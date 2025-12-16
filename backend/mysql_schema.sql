-- Harambee Platform - Production MySQL Schema

CREATE TABLE IF NOT EXISTS project (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    target_amount DECIMAL(19, 2),
    current_amount DECIMAL(19, 2) DEFAULT 0.00
);

CREATE TABLE IF NOT EXISTS donation (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    amount DECIMAL(19, 2) NOT NULL,
    donor_name VARCHAR(255),
    donor_phone VARCHAR(20),
    timestamp DATETIME,
    project_id BIGINT,
    CONSTRAINT fk_project FOREIGN KEY (project_id) REFERENCES project(id)
);

CREATE TABLE IF NOT EXISTS transaction (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    phone_number VARCHAR(20),
    amount DECIMAL(19, 2),
    purpose VARCHAR(255),
    status VARCHAR(20),
    mpesa_receipt_number VARCHAR(50),
    timestamp DATETIME,
    project_id BIGINT,
    CONSTRAINT fk_transaction_project FOREIGN KEY (project_id) REFERENCES project(id)
);
