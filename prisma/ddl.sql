-- Create Database
CREATE DATABASE IF NOT EXISTS notes_app;

-- Use Database
USE notes_app;

-- Create Notes Table
CREATE TABLE notes (
    id VARCHAR(30) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT DEFAULT '',
    user_id VARCHAR(30),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);