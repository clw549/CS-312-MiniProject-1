use blog;

CREATE USER IF NOT EXISTS 'cs312-server'@'localhost' IDENTIFIED BY "123";
GRANT ALL PRIVILEGES ON blog.* TO 'cs312-server'@'localhost';

DROP TABLE IF EXISTS Poster;
DROP TABLE IF EXISTS Post;


CREATE TABLE IF NOT EXISTS Poster (
  poster_id SERIAL PRIMARY KEY,
  poster_name VARCHAR(32) UNIQUE,
  poster_password VARCHAR(256)
);
CREATE TABLE IF NOT EXISTS Post (
  post_id SERIAL PRIMARY KEY,
  body VARCHAR(1024),
  header VARCHAR(256),
  post_date VARCHAR(256),
  poster_name VARCHAR(32),
  poster_id INT REFERENCES Poster(poster_id)
);

insert into poster (poster_name, poster_password)
values ("wow", "123");
insert into post (body, header, post_date, poster_name, poster_id)
values ("Hello World!", "Testing", "10/13/2025", "wow",
(SELECT poster_id FROM poster WHERE poster_name="wow"));
SELECT * FROM post;