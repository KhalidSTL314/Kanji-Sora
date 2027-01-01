package com.kanjisora.review;

import java.time.Instant;

public record ReviewEvent(int kanjiId, Rating rating, Instant reviewedAt, int intervalDays) {}
