CREATE DATABASE IF NOT EXISTS car_db;
USE car_db;

CREATE TABLE staff (
    staff_id INT PRIMARY KEY,
    staff_name VARCHAR(255),
    staff_role VARCHAR(255)
);

CREATE TABLE vehicle (
    vehicle_id INT PRIMARY KEY,
    vehicle_type VARCHAR(255),
    staff_id INT,
    price FLOAT,
    availability BOOLEAN,
    FOREIGN KEY (staff_id) REFERENCES staff(staff_id)
);
