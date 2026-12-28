package com.kanjisora.review;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.Duration;
import java.time.Instant;
import org.junit.jupiter.api.Test;

class SchedulerTest {
    private final Instant now = Instant.parse("2027-01-01T00:00:00Z");

    private void check(int previous, Rating rating, int days) {
        var next = Scheduler.next(previous, rating, now);
        assertEquals(days, next.intervalDays());
        assertEquals(now.plus(days == 0 ? Duration.ofMinutes(10) : Duration.ofDays(days)), next.dueAt());
    }

    @Test
    void schedulesEveryRating() {
        check(0, Rating.AGAIN, 0);
        check(8, Rating.AGAIN, 0);
        check(0, Rating.HARD, 1);
        check(10, Rating.HARD, 12);
        check(0, Rating.GOOD, 1);
        check(4, Rating.GOOD, 8);
        check(0, Rating.EASY, 4);
        check(4, Rating.EASY, 12);
        check(300, Rating.EASY, 365);
    }
}
