import Database from "better-sqlite3";

export const hspl_db = new Database("hospital.db")
hspl_db.pragma("foregin_keys = ON")


