import Database from "better-sqlite3";

export const school_db = new Database('school.db')
school_db.pragma("froegin_keys = ON")