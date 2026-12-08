create database hp_report;
use hp_report;

-- 1. BATCHES
CREATE TABLE batches (
    batch_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    batch_number VARCHAR(30) UNIQUE,
    pipe_diameter DECIMAL(6,2) NOT NULL,

    next_pipe_number INT NOT NULL DEFAULT 1,
    next_test_number INT NOT NULL DEFAULT 1,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. HEAT PIPES
CREATE TABLE heat_pipes (
    pipe_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    batch_id BIGINT NOT NULL,
    pipe_number INT NOT NULL,

    pipe_thickness DECIMAL(8,3),
    liquid_quantity_ml DECIMAL(8,3),

    wick_material VARCHAR(10) NOT NULL,

    inner_wall_thickness DECIMAL(8,3),

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_pipe_batch
        FOREIGN KEY (batch_id)
        REFERENCES batches(batch_id),

    CONSTRAINT uq_batch_pipe_number
        UNIQUE (batch_id, pipe_number),

    CONSTRAINT uq_batch_pipe_id
        UNIQUE (batch_id, pipe_id),

    CONSTRAINT chk_wick_material
        CHECK (wick_material IN ('MESH', 'POWDER'))
);

-- 3. TEST RECORDS
CREATE TABLE test_records (
    test_id BIGINT PRIMARY KEY AUTO_INCREMENT,

    batch_id BIGINT NOT NULL,
    pipe_id BIGINT NOT NULL,
    test_number INT NOT NULL,

    angle DECIMAL(6,2),

    power_w DECIMAL(8,2),
    voltage_v DECIMAL(8,2),
    current_a DECIMAL(8,2),

    hot_side_t1 DECIMAL(8,2),
    cold_side_t2 DECIMAL(8,2),
    ambient_t3 DECIMAL(8,2),

    delta_t DECIMAL(8,2)
        GENERATED ALWAYS AS (
            hot_side_t1 - cold_side_t2
        ) STORED,

    duration_minutes DECIMAL(8,2) NOT NULL,
    tested_at DATETIME NOT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT NULL
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_test_pipe
        FOREIGN KEY (batch_id, pipe_id)
        REFERENCES heat_pipes(batch_id, pipe_id),

    CONSTRAINT uq_batch_test_number
        UNIQUE (batch_id, test_number),

    INDEX idx_test_pipe (pipe_id),
    INDEX idx_tested_at (tested_at),
    INDEX idx_test_power (power_w)
);


-- ----------------------------------------------------------------------------
INSERT INTO batches (
    batch_id,
    batch_number,
    pipe_diameter,
    next_pipe_number,
    next_test_number
)
VALUES
(1, 'BATCH-000001', 6.00, 4, 5),
(2, 'BATCH-000002', 8.00, 3, 3);

-- ------------------------------------------
INSERT INTO heat_pipes (
    pipe_id,
    batch_id,
    pipe_number,
    pipe_thickness,
    liquid_quantity_ml,
    wick_material,
    inner_wall_thickness
)
VALUES
-- Batch 1: 6 mm pipes
(1, 1, 1, 0.50, 1.20, 'MESH',   0.30),
(2, 1, 2, 0.60, 1.40, 'POWDER', 0.35),
(3, 1, 3, 0.50, 1.30, 'MESH',   0.30),

-- Batch 2: 8 mm pipes
(4, 2, 1, 0.70, 1.80, 'POWDER', 0.40),
(5, 2, 2, 0.65, 1.60, 'MESH',   0.38);

-- -------------------------------------------------------

INSERT INTO test_records (
    test_id,
    batch_id,
    pipe_id,
    test_number,
    angle,
    power_w,
    voltage_v,
    current_a,
    hot_side_t1,
    cold_side_t2,
    ambient_t3,
    duration_minutes,
    tested_at
)
VALUES

-- Batch 1
(1, 1, 1, 1,  0, 15, 5.5, 2.7,
 79.31, 60.65, 29.50, 10,
 '2026-11-20 10:00:00'),

(2, 1, 1, 2, 30, 25, 7.2, 3.5,
 94.88, 66.03, 29.60, 10,
 '2026-11-20 10:30:00'),

(3, 1, 2, 3,  0, 25, 7.2, 3.5,
 94.33, 72.98, 29.50, 10,
 '2026-11-20 11:00:00'),

(4, 1, 1, 4, 45, 15, 5.5, 2.7,
 77.28, 64.72, 29.20, 10,
 '2026-11-20 11:30:00'),

-- Batch 2
(5, 2, 4, 1,  0, 25, 7.2, 3.5,
 98.50, 70.20, 29.80, 15,
 '2026-11-21 10:00:00'),

(6, 2, 5, 2, 30, 30, 8.0, 3.8,
 105.40, 75.60, 30.10, 15,
 '2026-11-21 10:30:00');

-- -------------------------------------------------------------------------------------------------
