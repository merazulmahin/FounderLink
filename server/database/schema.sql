-- ==========================================================
-- FounderLink Database Schema (PostgreSQL)
-- Course Project: Startup Co-founder Matching Platform
-- ==========================================================

-- 1. Create Database (Run in psql if not already created)
-- CREATE DATABASE founderlink_db;

-- 2. Users Table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(150),
    headline VARCHAR(255),
    bio TEXT,
    skills JSONB DEFAULT '[]'::jsonb,
    location VARCHAR(100),
    avatar VARCHAR(255),
    experience VARCHAR(255),
    education VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Startup Posts Table
CREATE TABLE IF NOT EXISTS startup_posts (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    tagline VARCHAR(300) NOT NULL,
    category VARCHAR(100) NOT NULL,
    stage VARCHAR(100) NOT NULL,
    equity VARCHAR(100),
    location VARCHAR(100),
    required_roles JSONB DEFAULT '[]'::jsonb,
    required_skills JSONB DEFAULT '[]'::jsonb,
    description TEXT NOT NULL,
    author_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    author_name VARCHAR(100) NOT NULL,
    author_headline VARCHAR(255),
    author_avatar VARCHAR(255),
    author_email VARCHAR(150) NOT NULL,
    created_at VARCHAR(50)
);

-- 4. Indexes for fast search
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_posts_author ON startup_posts(author_id);
CREATE INDEX IF NOT EXISTS idx_posts_category ON startup_posts(category);
