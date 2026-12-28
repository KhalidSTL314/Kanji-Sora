package com.kanjisora.review;

import java.time.Duration;
import java.time.Instant;

/** AGAIN: 10 minutes. HARD: x1.2 (min 1 day). GOOD: 1 day, then x2. EASY: 4 days, then x3. */
final class Scheduler {
    static final int MAX_DAYS = 365;

    record Next(int intervalDays, Instant dueAt, String status) {}

    static Next next(int previousDays, Rating rating, Instant now) {
        int days = switch (rating) {
            case AGAIN -> 0;
            case HARD -> Math.max(1, (int) Math.ceil(previousDays * 1.2));
            case GOOD -> previousDays == 0 ? 1 : previousDays * 2;
            case EASY -> previousDays == 0 ? 4 : previousDays * 3;
        };
        days = Math.min(days, MAX_DAYS);
        Instant due = now.plus(days == 0 ? Duration.ofMinutes(10) : Duration.ofDays(days));
        String status = days >= 21 ? "LEARNED" : days >= 1 ? "REVIEWING" : "LEARNING";
        return new Next(days, due, status);
    }
}
