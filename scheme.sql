-- Aircraft Table
CREATE TABLE aircraft (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    model VARCHAR(100) NOT NULL,
    capacity INT NOT NULL,
    status VARCHAR(50) NOT NULL
);

-- Pilot Table
CREATE TABLE pilot (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    license_number VARCHAR(100) UNIQUE NOT NULL,
    experience_years INT NOT NULL
);

-- Flight Table
CREATE TABLE flight (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    aircraft_id BIGINT,
    pilot_id BIGINT,
    departure VARCHAR(100),
    destination VARCHAR(100),
    departure_time DATETIME,
    arrival_time DATETIME,
    FOREIGN KEY (aircraft_id) REFERENCES aircraft(id) ON DELETE CASCADE,
    FOREIGN KEY (pilot_id) REFERENCES pilot(id) ON DELETE CASCADE
);

-- Maintenance Table
CREATE TABLE maintenance (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    aircraft_id BIGINT,
    maintenance_date DATE,
    description TEXT,
    status VARCHAR(50),
    FOREIGN KEY (aircraft_id) REFERENCES aircraft(id) ON DELETE CASCADE
);

-- Ticket Table
CREATE TABLE ticket (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    flight_id BIGINT,
    passenger_name VARCHAR(100),
    seat_number VARCHAR(10),
    price DECIMAL(10,2),
    FOREIGN KEY (flight_id) REFERENCES flight(id) ON DELETE CASCADE
);
-- Aircraft Data
INSERT INTO aircraft (model, capacity, status) VALUES
('Boeing 737', 180, 'Active'),
('Airbus A320', 160, 'Maintenance');

-- Pilot Data
INSERT INTO pilot (name, license_number, experience_years) VALUES
('John Smith', 'LIC12345', 10),
('David Lee', 'LIC67890', 7);

-- Flight Data
INSERT INTO flight (aircraft_id, pilot_id, departure, destination, departure_time, arrival_time) VALUES
(1, 1, 'New York', 'London', '2026-03-10 08:00:00', '2026-03-10 20:00:00');

-- Maintenance Data
INSERT INTO maintenance (aircraft_id, maintenance_date, description, status) VALUES
(2, '2026-03-01', 'Engine checkup', 'In Progress');

-- Ticket Data
INSERT INTO ticket (flight_id, passenger_name, seat_number, price) VALUES
(1, 'Alice Brown', '12A', 850.00);