-- Crear la base de dades
CREATE DATABASE IF NOT EXISTS cotxes CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cotxes;

-- === Taules mestres ===

-- Marques de cotxes
CREATE TABLE marques (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- Models (referencien marques)
-- RESTRICT: no es pot esborrar una marca que encara té models
CREATE TABLE models (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    any_llancament INT,
    id_marca INT NOT NULL,
    CONSTRAINT fk_models_marca
        FOREIGN KEY (id_marca) REFERENCES marques(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Segments/Tipologies (urbà, compacte, SUV, berlina...)
CREATE TABLE segments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- Característiques (AC, GPS, Bluetooth...)
CREATE TABLE caracteristiques (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- === Entitat d'instància ===

-- Vehicles concrets
-- VIN únic per vehicle
-- RESTRICT: no es pot esborrar un model que encara té vehicles
CREATE TABLE vehicles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vin VARCHAR(20) NOT NULL UNIQUE,
    any_fabricacio INT NOT NULL,
    color VARCHAR(50),
    id_model INT NOT NULL,
    CONSTRAINT fk_vehicles_model
        FOREIGN KEY (id_model) REFERENCES models(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- === Relacions many-to-many ===

-- Relació models ↔ segments (un model pot pertànyer a més d’un segment/mercat)
-- CASCADE: si s'esborra un model o un segment, s'esborren les seves files d'aquesta taula
CREATE TABLE model_segment (
    id_model INT NOT NULL,
    id_segment INT NOT NULL,
    PRIMARY KEY (id_model, id_segment),
    CONSTRAINT fk_model_segment_model
        FOREIGN KEY (id_model) REFERENCES models(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_model_segment_segment
        FOREIGN KEY (id_segment) REFERENCES segments(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Relació vehicles ↔ característiques (cada vehicle pot tenir múltiples característiques)
-- CASCADE: si s'esborra un vehicle o una característica, s'esborren les seves files d'aquesta taula
CREATE TABLE vehicle_caracteristica (
    id_vehicle INT NOT NULL,
    id_caracteristica INT NOT NULL,
    PRIMARY KEY (id_vehicle, id_caracteristica),
    CONSTRAINT fk_vehicle_caracteristica_vehicle
        FOREIGN KEY (id_vehicle) REFERENCES vehicles(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_vehicle_caracteristica_caracteristica
        FOREIGN KEY (id_caracteristica) REFERENCES caracteristiques(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- === Dades d'exemple ===

-- Marques
INSERT INTO marques (nom) VALUES
('Toyota'),
('Volkswagen'),
('Seat'),
('BMW'),
('Hyundai');

-- Models
INSERT INTO models (nom, any_llancament, id_marca) VALUES
('Corolla', 1966, 1),     -- Toyota
('Golf', 1974, 2),        -- Volkswagen
('León', 1999, 3),        -- Seat
('Serie 3', 1975, 4),     -- BMW
('i30', 2007, 5);         -- Hyundai

-- Segments
INSERT INTO segments (nom) VALUES
('Urbà'),
('Compacte'),
('Berlina'),
('SUV'),
('Familiar');

-- Característiques
INSERT INTO caracteristiques (nom) VALUES
('Aire condicionat'),
('Navegador GPS'),
('Bluetooth'),
('Control de creuer'),
('Càmera posterior');

-- Assignació models ↔ segments
INSERT INTO model_segment (id_model, id_segment) VALUES
(1, 2), -- Corolla -> Compacte
(2, 2), -- Golf -> Compacte
(3, 2), -- León -> Compacte
(4, 3), -- Serie 3 -> Berlina
(5, 2); -- i30 -> Compacte

-- Vehicles (instàncies concretes amb VIN)
INSERT INTO vehicles (vin, any_fabricacio, color, id_model) VALUES
('VINTOYCOR123456789', 2021, 'Blanc', 1),
('VINVWGOF987654321', 2020, 'Negre', 2),
('VINSEALEO112233445', 2022, 'Vermell', 3),
('VINBMW3ER556677889', 2019, 'Gris', 4),
('VINHYUI30123456789', 2023, 'Blau', 5);

-- Assignació vehicles ↔ característiques
INSERT INTO vehicle_caracteristica (id_vehicle, id_caracteristica) VALUES
(1, 1), -- Corolla -> Aire condicionat
(1, 3), -- Corolla -> Bluetooth
(2, 1), -- Golf -> Aire condicionat
(2, 2), -- Golf -> Navegador GPS
(2, 4), -- Golf -> Control de creuer
(3, 1), -- León -> Aire condicionat
(3, 5), -- León -> Càmera posterior
(4, 1), -- Serie 3 -> Aire condicionat
(4, 2), -- Serie 3 -> Navegador GPS
(4, 3), -- Serie 3 -> Bluetooth
(5, 1), -- i30 -> Aire condicionat
(5, 3), -- i30 -> Bluetooth
(5, 4); -- i30 -> Control de creuer
