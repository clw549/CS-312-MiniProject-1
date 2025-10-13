CREATE DATABASE IF NOT EXISTS blog;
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
SELECT * FROM poster;

insert into poster (poster_id,poster_name,poster_password) VALUES
((1,"wow","123"),
(2,"MrMans","MrsWomands"),
(3,"Pickle","RICK"),
(4,"Gregory1","GlamRockFreddy"),
(5,"K1ng","number#1"),
(10,"001001","100100"),
(12,"Guy","guy"),
(14,"C","s"))

insert into post (post_id,body,header,post_date,poster_name,poster_id) VALUES
((1,"Hello World!",Testing,10/13/2025,wow,1),
(3,"123 33",123,"Mon Oct 13 2025 14:29:29 GMT-0700 (Mountain Standard Time)",wow,1),
(5,"I lost her at the fair, I am waiting for her at the ferris wheel.","Have you seen my wife?","Mon Oct 13 2025 15:01:06 GMT-0700 (Mountain Standard Time)",MrMans,2),
(6,"Does anyone have pickles I can have? I really really need pickles.","I need more pickles","Mon Oct 13 2025 15:02:25 GMT-0700 (Mountain Standard Time)",Pickle,3),
(7,"I REALLY need more pickles, I will do advertising of your pickle brand for more pickles.","pickle sponsorship?","Mon Oct 13 2025 15:06:12 GMT-0700 (Mountain Standard Time)",Pickle,3),
(8,"Please can someone help me get out of the mega pizza plex? I am stuck in here! I cant let the security gard know I am here, I don't trust her.","HELP IM STUCK IN THE PIZZA PLEX","Mon Oct 13 2025 15:05:50 GMT-0700 (Mountain Standard Time)",Gregory1,4),
(9,"you drool","I RULE","Mon Oct 13 2025 15:07:31 GMT-0700 (Mountain Standard Time)",K1ng,5),
(10,"100100111010011001 1",1010010011101001101,"Mon Oct 13 2025 15:55:29 GMT-0700 (Mountain Standard Time)",001001,10))