package com.kanjisora.review;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:stats-test")
@AutoConfigureMockMvc
class StatsApiTest {
    @Autowired MockMvc mvc;

    private void rate(String rating) throws Exception {
        mvc.perform(post("/api/reviews/1").contentType(MediaType.APPLICATION_JSON)
                .content("{\"rating\":\"" + rating + "\"}")).andExpect(status().isOk());
    }

    @Test
    void statsFollowReviews() throws Exception {
        mvc.perform(get("/api/stats")).andExpect(jsonPath("$.activity.totalReviews").value(0))
                .andExpect(jsonPath("$.mastery.NEW").value(100)).andExpect(jsonPath("$.dailyGoal").value(10));
        rate("AGAIN");
        rate("GOOD");
        mvc.perform(get("/api/stats?zone=America/Chicago"))
                .andExpect(jsonPath("$.activity.totalReviews").value(2))
                .andExpect(jsonPath("$.activity.today.kanji").value(1))
                .andExpect(jsonPath("$.activity.ratings.AGAIN").value(1))
                .andExpect(jsonPath("$.activity.currentStreak").value(1))
                .andExpect(jsonPath("$.mastery.REVIEWING").value(1))
                .andExpect(jsonPath("$.mastery.NEW").value(99));
        mvc.perform(put("/api/stats/goal").contentType(MediaType.APPLICATION_JSON).content("{\"dailyGoal\":5}"))
                .andExpect(status().isOk());
        mvc.perform(get("/api/stats")).andExpect(jsonPath("$.dailyGoal").value(5));
        mvc.perform(put("/api/stats/goal").contentType(MediaType.APPLICATION_JSON).content("{\"dailyGoal\":0}"))
                .andExpect(status().isBadRequest());
        mvc.perform(get("/api/stats?zone=Nowhere")).andExpect(status().isBadRequest());
    }
}
