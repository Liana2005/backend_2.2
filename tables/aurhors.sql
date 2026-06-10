-- id — auto-incrementing primary key
--• name — text, cannot be empty
--• birth_year — integer, must be between 1000 and 2100
--• country — text, with a default value of 'Unknown'

insert into aurhors (name, birth_year,country)
VALUES('Hovhannes Tumanyan',1869,'Armenia'),
      ('Hovhannes Shiraz',1915,'Georgia'),
      ('Siamanto',1878,'Armenia');
