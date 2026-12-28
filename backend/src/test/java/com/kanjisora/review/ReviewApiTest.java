package com.kanjisora.review;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:api-test")
@AutoConfigureMockMvc
class ReviewApiTest {
    @Autowired MockMvc mvc;

    private org.springframework.test.web.servlet.ResultActions rate(int id, String json) throws Exception {
        return mvc.perform(post("/api/reviews/" + id).contentType(MediaType.APPLICATION_JSON).content(json));
    }

    @Test
    void reviewFlow() throws Exception {
        mvc.perform(get("/api/reviews/session")).andExpect(jsonPath("$.length()").value(10));
        rate(1, "{\"rating\":\"GOOD\"}").andExpect(status().isOk()).andExpect(jsonPath("$.intervalDays").value(1));
        rate(1, "{\"rating\":\"GOOD\"}").andExpect(jsonPath("$.intervalDays").value(2))
                .andExpect(jsonPath("$.reviewCount").value(2));
        mvc.perform(get("/api/reviews")).andExpect(jsonPath("$.length()").value(1));
        mvc.perform(get("/api/reviews/session")).andExpect(jsonPath("$[0].id").value(2));
        rate(999, "{\"rating\":\"GOOD\"}").andExpect(status().isNotFound());
        rate(1, "{\"rating\":\"NOPE\"}").andExpect(status().isBadRequest());
        rate(1, "{}").andExpect(status().isBadRequest());
    }
}
