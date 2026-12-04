import Database from "better-sqlite3";

export const gym_db = new Database("gym.db")
gym_db.pragma("foregin_keys = ON")