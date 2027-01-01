package com.kanjisora.review;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import org.junit.jupiter.api.Test;

class StatisticsTest {
    private final ZoneId zone = ZoneId.of("America/Chicago");

    private ReviewEvent event(int id, Rating rating, String at) {
        return new ReviewEvent(id, rating, Instant.parse(at), 0);
    }

    private final List<ReviewEvent> history = List.of(
            event(1, Rating.GOOD, "2027-01-01T18:00:00Z"),
            event(1, Rating.GOOD, "2027-01-02T18:00:00Z"),
            event(1, Rating.GOOD, "2027-01-03T18:00:00Z"),
            event(1, Rating.AGAIN, "2027-01-06T18:00:00Z"),
            // 10pm on January 6 in Chicago, already January 7 in UTC
            event(1, Rating.EASY, "2027-01-07T04:00:00Z"),
            event(2, Rating.HARD, "2027-01-07T18:00:00Z"));

    @Test
    void countsByLocalDay() {
        var result = Statistics.of(history, zone, LocalDate.parse("2027-01-07"));
        assertEquals(6, result.totalReviews());
        assertEquals(5, result.days().size());
        assertEquals(new Statistics.Day(LocalDate.parse("2027-01-06"), 2, 1), result.days().get(3));
        assertEquals(3, result.ratings().get(Rating.GOOD));
        assertEquals(2, result.currentStreak());
        assertEquals(3, result.longestStreak());
    }

    @Test
    void streakSurvivesUntilADayIsMissed() {
        assertEquals(2, Statistics.of(history, zone, LocalDate.parse("2027-01-08")).currentStreak());
        assertEquals(0, Statistics.of(history, zone, LocalDate.parse("2027-01-09")).currentStreak());
        assertEquals(0, Statistics.of(List.of(), zone, LocalDate.parse("2027-01-09")).longestStreak());
    }
}
