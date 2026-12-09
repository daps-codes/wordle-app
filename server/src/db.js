import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync(':memory:')

//  Creates database tables

// Users table
db.exec(`
    CREATE TABLE users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        profile_pic_url TEXT,
        password TEXT
    )    
`)

// Streaks table
db.exec(`
    CREATE TABLE streaks(
        user_id INTEGER PRIMARY KEY,
        last_correct_day TEXT,
        streak INTEGER
    )
`)

export default db