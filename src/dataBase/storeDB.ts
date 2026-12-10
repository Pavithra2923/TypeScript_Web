import Database from "better-sqlite3";


export const store_db = new Database("store.db")
store_db.pragma("foregin_keys = ON")