package com.kanjisora.kanji;

import java.util.List;
import java.util.Optional;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
public class KanjiRepository {
    private final JdbcClient jdbc;

    KanjiRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    // Per-kanji queries are acceptable for 100 rows; batch them before scaling up.
    public List<Kanji> findAll() {
        return jdbc.sql("SELECT id FROM kanji ORDER BY id").query(Integer.class).list()
                .stream().map(id -> findById(id).orElseThrow()).toList();
    }

    public int count() {
        return jdbc.sql("SELECT COUNT(*) FROM kanji").query(Integer.class).single();
    }

    public Optional<Kanji> findById(int id) {
        return jdbc.sql("SELECT literal, strokes, jlpt FROM kanji WHERE id = ?").param(id)
                .query((rs, row) -> new Kanji(id, rs.getString("literal"), rs.getInt("strokes"),
                        rs.getInt("jlpt"), meanings(id), readings(id, "ON"), readings(id, "KUN"), words(id)))
                .optional();
    }

    private List<Kanji.Word> words(int id) {
        return jdbc.sql("SELECT word, reading, meaning, sentence_ja, sentence_en FROM kanji_word WHERE kanji_id = ? ORDER BY position")
                .param(id)
                .query((rs, row) -> new Kanji.Word(rs.getString("word"), rs.getString("reading"),
                        rs.getString("meaning"), rs.getString("sentence_ja"), rs.getString("sentence_en")))
                .list();
    }

    private List<String> meanings(int id) {
        return jdbc.sql("SELECT meaning FROM kanji_meaning WHERE kanji_id = ? ORDER BY position")
                .param(id).query(String.class).list();
    }

    private List<String> readings(int id, String type) {
        return jdbc.sql("SELECT reading FROM kanji_reading WHERE kanji_id = ? AND type = ? ORDER BY position")
                .param(id).param(type).query(String.class).list();
    }
}
