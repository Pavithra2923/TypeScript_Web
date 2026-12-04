// src/dataBase/libraryDB.ts
import Database from "better-sqlite3";

export const library_db = new Database("library.db");
library_db.pragma("foreign_keys = ON");