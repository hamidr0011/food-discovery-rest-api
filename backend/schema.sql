CREATE DATABASE IF NOT EXISTS task_05_food_home_filter;
USE task_05_food_home_filter;

CREATE TABLE IF NOT EXISTS restaurants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(140) NOT NULL,
  cuisine VARCHAR(80) NOT NULL,
  rating DECIMAL(2,1) NOT NULL
);

INSERT INTO restaurants (name, cuisine, rating) VALUES
('Seoul Spoon', 'Korean', 4.7),
('Roma Oven', 'Italian', 4.5),
('Tokyo Bowl', 'Japanese', 4.6),
('Spice Route', 'Indian', 4.4);
