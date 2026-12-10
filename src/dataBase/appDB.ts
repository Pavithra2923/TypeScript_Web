import Database from "better-sqlite3";

export const app_db = new Database("app.db")
app_db.pragma("foregin_keys = ON")