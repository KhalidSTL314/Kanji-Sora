package com.kanjisora.review;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.kanjisora.KanjiSoraApplication;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

class PersistenceTest {
    @TempDir Path dir;

    private ConfigurableApplicationContext start() {
        return new SpringApplicationBuilder(KanjiSoraApplication.class)
                .run("--server.port=0", "--spring.datasource.url=jdbc:h2:file:" + dir.resolve("db"));
    }

    @Test
    void historySurvivesRestart() {
        try (var app = start()) {
            app.getBean(ReviewController.class).submit(1, new ReviewController.Submission(Rating.EASY));
            app.getBean(StatsController.class).setGoal(new StatsController.Goal(25));
        }
        try (var app = start()) {
            assertEquals(4, app.getBean(ReviewController.class).states().get(0).intervalDays());
            var stats = app.getBean(StatsController.class).stats("UTC");
            assertEquals(1, stats.activity().totalReviews());
            assertEquals(25, stats.dailyGoal());
        }
    }
}
