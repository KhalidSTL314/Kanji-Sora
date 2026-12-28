CREATE TABLE IF NOT EXISTS kanji (
  id INT PRIMARY KEY,
  literal VARCHAR(4) NOT NULL UNIQUE,
  strokes INT NOT NULL,
  jlpt INT NOT NULL
);
CREATE TABLE IF NOT EXISTS kanji_meaning (
  kanji_id INT NOT NULL REFERENCES kanji(id),
  position INT NOT NULL,
  meaning VARCHAR(100) NOT NULL,
  PRIMARY KEY (kanji_id, position)
);
CREATE TABLE IF NOT EXISTS kanji_reading (
  kanji_id INT NOT NULL REFERENCES kanji(id),
  type VARCHAR(3) NOT NULL CHECK (type IN ('ON','KUN')),
  position INT NOT NULL,
  reading VARCHAR(40) NOT NULL,
  PRIMARY KEY (kanji_id, type, position)
);
CREATE TABLE IF NOT EXISTS review_state (
  kanji_id INT PRIMARY KEY REFERENCES kanji(id),
  status VARCHAR(10) NOT NULL,
  interval_days INT NOT NULL,
  due_at TIMESTAMP WITH TIME ZONE NOT NULL,
  review_count INT NOT NULL,
  last_reviewed_at TIMESTAMP WITH TIME ZONE NOT NULL
);
CREATE TABLE IF NOT EXISTS review_history (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  kanji_id INT NOT NULL REFERENCES kanji(id),
  rating VARCHAR(5) NOT NULL,
  reviewed_at TIMESTAMP WITH TIME ZONE NOT NULL,
  interval_days INT NOT NULL,
  due_at TIMESTAMP WITH TIME ZONE NOT NULL
);
