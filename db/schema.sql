-- SlotHub database schema

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('ADMIN', 'STAFF', 'STUDENT') NOT NULL DEFAULT 'STUDENT',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Resources table (Rooms, Labs, Equipment)
CREATE TABLE IF NOT EXISTS resources (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type ENUM('ROOM', 'LAB', 'EQUIPMENT') NOT NULL,
  capacity INT,
  location VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Availability table (When resources are available)
CREATE TABLE IF NOT EXISTS availability (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resource_id INT NOT NULL,
  day_of_week ENUM('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  resource_id INT NOT NULL,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status ENUM('PENDING', 'CONFIRMED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_booking (resource_id, booking_date, start_time, end_time),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE
);

-- Waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  resource_id INT NOT NULL,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  position INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE
);

-- Sample data for testing

-- Admin user (password: admin123)
INSERT INTO users (name, email, password, role) 
VALUES ('Admin User', 'admin@slothub.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN');

-- Staff user (password: staff123)
INSERT INTO users (name, email, password, role) 
VALUES ('Staff User', 'staff@slothub.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'STAFF');

-- Student user (password: student123)
INSERT INTO users (name, email, password, role) 
VALUES ('Student User', 'student@slothub.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'STUDENT');

-- Sample resources
INSERT INTO resources (name, description, type, capacity, location) 
VALUES 
('Computer Lab 101', 'Main computer lab with 30 workstations', 'LAB', 30, 'Main Building, Floor 1'),
('Conference Room A', 'Small meeting room with projector', 'ROOM', 10, 'Admin Building, Floor 2'),
('Physics Lab', 'Laboratory with equipment for physics experiments', 'LAB', 25, 'Science Building, Floor 3'),
('Digital Camera', 'Professional DSLR Camera', 'EQUIPMENT', 1, 'Media Center');

-- Sample availability
INSERT INTO availability (resource_id, day_of_week, start_time, end_time) VALUES 
(1, 'MONDAY', '08:00:00', '18:00:00'),
(1, 'TUESDAY', '08:00:00', '18:00:00'),
(1, 'WEDNESDAY', '08:00:00', '18:00:00'),
(1, 'THURSDAY', '08:00:00', '18:00:00'),
(1, 'FRIDAY', '08:00:00', '16:00:00'),
(2, 'MONDAY', '09:00:00', '17:00:00'),
(2, 'TUESDAY', '09:00:00', '17:00:00'),
(2, 'WEDNESDAY', '09:00:00', '17:00:00'),
(2, 'THURSDAY', '09:00:00', '17:00:00'),
(2, 'FRIDAY', '09:00:00', '15:00:00');
