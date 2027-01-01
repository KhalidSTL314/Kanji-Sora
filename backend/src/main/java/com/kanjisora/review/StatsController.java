package com.kanjisora.review;

import com.kanjisora.kanji.KanjiRepository;
import java.time.Clock;
import java.time.DateTimeException;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/stats")
public class StatsController {
    record Stats(Statistics.Activity activity, int dailyGoal, Map<String, Integer> mastery, int totalKanji) {}

    record Goal(Integer dailyGoal) {}

    private final ReviewRepository reviews;
    private final KanjiRepository kanji;
    private final Clock clock;

    StatsController(ReviewRepository reviews, KanjiRepository kanji, Clock clock) {
        this.reviews = reviews;
        this.kanji = kanji;
        this.clock = clock;
    }

    @GetMapping
    @Transactional(readOnly = true)
    public Stats stats(@RequestParam(defaultValue = "UTC") String zone) {
        ZoneId zoneId;
        try {
            zoneId = ZoneId.of(zone);
        } catch (DateTimeException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "unknown time zone");
        }
        int total = kanji.count();
        var states = reviews.findAll();
        var mastery = new LinkedHashMap<String, Integer>();
        mastery.put("NEW", total - states.size());
        for (String status : new String[] {"LEARNING", "REVIEWING", "LEARNED"}) mastery.put(status, 0);
        states.forEach(s -> mastery.merge(s.status(), 1, Integer::sum));
        var activity = Statistics.of(reviews.history(), zoneId, LocalDate.ofInstant(clock.instant(), zoneId));
        return new Stats(activity, reviews.dailyGoal(), mastery, total);
    }

    @PutMapping("/goal")
    public Goal setGoal(@RequestBody Goal goal) {
        if (goal.dailyGoal() == null || goal.dailyGoal() < 1 || goal.dailyGoal() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "dailyGoal must be from 1 to 100");
        }
        reviews.saveDailyGoal(goal.dailyGoal());
        return goal;
    }
}
