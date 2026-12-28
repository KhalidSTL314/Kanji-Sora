package com.kanjisora.review;

import com.kanjisora.kanji.Kanji;
import com.kanjisora.kanji.KanjiRepository;
import java.time.Clock;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {
    static final int NEW_PER_SESSION = 10;

    record Submission(Rating rating) {}

    private final ReviewRepository reviews;
    private final KanjiRepository kanji;
    private final Clock clock;

    ReviewController(ReviewRepository reviews, KanjiRepository kanji, Clock clock) {
        this.reviews = reviews;
        this.kanji = kanji;
        this.clock = clock;
    }

    @GetMapping
    public List<ReviewState> states() {
        return reviews.findAll();
    }

    /** Due cards (oldest first), followed by up to 10 unseen Kanji. */
    @GetMapping("/session")
    public List<Kanji> session() {
        Instant now = clock.instant();
        List<Kanji> all = kanji.findAll();
        Map<Integer, Kanji> byId = all.stream().collect(Collectors.toMap(Kanji::id, Function.identity()));
        List<ReviewState> states = reviews.findAll();
        var seen = states.stream().map(ReviewState::kanjiId).collect(Collectors.toSet());
        return Stream.concat(
                states.stream().filter(s -> !s.dueAt().isAfter(now)).map(s -> byId.get(s.kanjiId())),
                all.stream().filter(k -> !seen.contains(k.id())).limit(NEW_PER_SESSION)).toList();
    }

    @PostMapping("/{kanjiId}")
    @Transactional
    public ReviewState submit(@PathVariable int kanjiId, @RequestBody Submission body) {
        if (body.rating() == null) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "rating is required");
        if (kanji.findById(kanjiId).isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        Instant now = clock.instant();
        var previous = reviews.find(kanjiId);
        var next = Scheduler.next(previous.map(ReviewState::intervalDays).orElse(0), body.rating(), now);
        var state = new ReviewState(kanjiId, next.status(), next.intervalDays(), next.dueAt(),
                previous.map(ReviewState::reviewCount).orElse(0) + 1);
        reviews.save(state, body.rating(), now);
        return state;
    }
}
