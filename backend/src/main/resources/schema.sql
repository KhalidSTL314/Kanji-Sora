CREATE TABLE kanji (
  id INT PRIMARY KEY,
  literal VARCHAR(4) NOT NULL UNIQUE,
  strokes INT NOT NULL,
  jlpt INT NOT NULL
);
CREATE TABLE kanji_meaning (
  kanji_id INT NOT NULL REFERENCES kanji(id),
  position INT NOT NULL,
  meaning VARCHAR(100) NOT NULL,
  PRIMARY KEY (kanji_id, position)
);
CREATE TABLE kanji_reading (
  kanji_id INT NOT NULL REFERENCES kanji(id),
  type VARCHAR(3) NOT NULL CHECK (type IN ('ON','KUN')),
  position INT NOT NULL,
  reading VARCHAR(40) NOT NULL,
  PRIMARY KEY (kanji_id, type, position)
);
