package com.kanjisora.review;

import java.time.Instant;

public record ReviewState(int kanjiId, String status, int intervalDays, Instant dueAt, int reviewCount) {}
