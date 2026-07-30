-- ============================================================
--  FridgeChef — MySQL Database Schema
--  Run this once in phpMyAdmin or MySQL Workbench
-- ============================================================

CREATE DATABASE IF NOT EXISTS fridgechef CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fridgechef;

-- ── USERS ──────────────────────────────────────────────────
CREATE TABLE users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)        NOT NULL,
  email      VARCHAR(255) UNIQUE NOT NULL,
  password   VARCHAR(255)        NOT NULL,  -- bcrypt hash
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── MEAL PLANS ─────────────────────────────────────────────
-- One row per meal slot per user per week
-- week_key  = e.g. "2026-W23"
-- day_slot  = e.g. "Mon-Breakfast", "Fri-Dinner"
-- recipe_key = e.g. "frittata", "soup"
CREATE TABLE meal_plans (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT         NOT NULL,
  week_key   VARCHAR(10) NOT NULL,
  day_slot   VARCHAR(30) NOT NULL,
  recipe_key VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY uq_meal (user_id, week_key, day_slot)
);

-- ── FRIDGE ITEMS ───────────────────────────────────────────
-- status: 'ok' | 'low' | 'miss'
CREATE TABLE fridge_items (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT          NOT NULL,
  emoji      VARCHAR(10)  NOT NULL,
  name       VARCHAR(100) NOT NULL,
  status     ENUM('ok','low','miss') DEFAULT 'ok',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ── SHOPPING LIST ──────────────────────────────────────────
CREATE TABLE shopping_list (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT          NOT NULL,
  item       VARCHAR(200) NOT NULL,
  is_urgent  TINYINT(1)   DEFAULT 0,
  is_checked TINYINT(1)   DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);


ALTER TABLE shopping_list 
  ADD COLUMN recipe_name VARCHAR(200) DEFAULT NULL,
  ADD COLUMN recipe_img  VARCHAR(500) DEFAULT NULL,
  ADD COLUMN recipe_id   VARCHAR(20)  DEFAULT NULL;