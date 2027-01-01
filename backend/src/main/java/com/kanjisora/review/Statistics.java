package com.kanjisora.review;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.EnumMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;

/** Activity figures derived from review history. Days are calendar days in the learner's time zone. */
final class Statistics {
    record Day(LocalDate date, int reviews, int kanji) {}

    record Activity(int totalReviews, Day today, List<Day> days, Map<Rating, Integer> ratings,
                    int currentStreak, int longestStreak) {}

    static Activity of(List<ReviewEvent> history, ZoneId zone, LocalDate today) {
        var ratings = new EnumMap<Rating, Integer>(Rating.class);
        for (Rating rating : Rating.values()) ratings.put(rating, 0);
        var reviews = new TreeMap<LocalDate, Integer>();
        var kanji = new TreeMap<LocalDate, Set<Integer>>();
        for (ReviewEvent event : history) {
            LocalDate date = event.reviewedAt().atZone(zone).toLocalDate();
            ratings.merge(event.rating(), 1, Integer::sum);
            reviews.merge(date, 1, Integer::sum);
            kanji.computeIfAbsent(date, d -> new HashSet<>()).add(event.kanjiId());
        }
        List<Day> days = reviews.keySet().stream()
                .map(date -> new Day(date, reviews.get(date), kanji.get(date).size())).toList();

        int longest = 0;
        int run = 0;
        LocalDate previous = null;
        for (LocalDate date : reviews.keySet()) {
            run = previous != null && previous.plusDays(1).equals(date) ? run + 1 : 1;
            longest = Math.max(longest, run);
            previous = date;
        }

        // A streak stays alive until a whole day passes without a review.
        int current = 0;
        LocalDate date = reviews.containsKey(today) ? today : today.minusDays(1);
        while (reviews.containsKey(date)) {
            current++;
            date = date.minusDays(1);
        }

        Day now = new Day(today, reviews.getOrDefault(today, 0), kanji.getOrDefault(today, Set.of()).size());
        return new Activity(history.size(), now, days, ratings, current, longest);
    }
}
