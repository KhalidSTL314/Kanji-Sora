package com.kanjisora.kanji;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/kanji")
public class KanjiController {
    private final KanjiRepository repository;

    KanjiController(KanjiRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Kanji> all() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Kanji> one(@PathVariable int id) {
        return ResponseEntity.of(repository.findById(id));
    }
}
