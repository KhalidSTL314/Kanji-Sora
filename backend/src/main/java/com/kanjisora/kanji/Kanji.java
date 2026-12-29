package com.kanjisora.kanji;

import java.util.List;

public record Kanji(int id, String character, int strokes, int jlpt,
                    List<String> meanings, List<String> onyomi, List<String> kunyomi, List<Word> words) {
    public record Word(String word, String reading, String meaning,
                       String sentenceJa, String sentenceEn) {}
}
