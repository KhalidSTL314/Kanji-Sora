package com.kanjisora.review;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Optional;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class ReviewRepository {
    private static final String SELECT = "SELECT kanji_id, status, interval_days, due_at, review_count FROM review_state";
    private final JdbcClient jdbc;

    ReviewRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    List<ReviewState> findAll() {
        return jdbc.sql(SELECT + " ORDER BY due_at, kanji_id").query(ReviewRepository::map).list();
    }

    Optional<ReviewState> find(int kanjiId) {
        return jdbc.sql(SELECT + " WHERE kanji_id = ?").param(kanjiId).query(ReviewRepository::map).optional();
    }

    void save(ReviewState s, Rating rating, Instant now) {
        OffsetDateTime at = now.atOffset(ZoneOffset.UTC);
        OffsetDateTime due = s.dueAt().atOffset(ZoneOffset.UTC);
        jdbc.sql("MERGE INTO review_state (kanji_id, status, interval_days, due_at, review_count, last_reviewed_at) VALUES (?,?,?,?,?,?)")
                .params(s.kanjiId(), s.status(), s.intervalDays(), due, s.reviewCount(), at).update();
        jdbc.sql("INSERT INTO review_history (kanji_id, rating, reviewed_at, interval_days, due_at) VALUES (?,?,?,?,?)")
                .params(s.kanjiId(), rating.name(), at, s.intervalDays(), due).update();
    }

    private static ReviewState map(ResultSet rs, int row) throws SQLException {
        return new ReviewState(rs.getInt("kanji_id"), rs.getString("status"), rs.getInt("interval_days"),
                rs.getObject("due_at", OffsetDateTime.class).toInstant(), rs.getInt("review_count"));
    }
}
