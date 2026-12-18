import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync(':memory:')

//  Creates database tables

// Users table
db.exec(`
    CREATE TABLE users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        isDeleted BOOLEAN DEFAULT 0,
        profile_pic_url TEXT DEFAULT 'https://www.svgrepo.com/show/343494/profile-user-account.svg',
        password TEXT,
        date_joined TEXT
    )    
`)

// Streaks table
db.exec(`
    CREATE TABLE streaks(
        user_id INTEGER PRIMARY KEY,
        last_correct_day TEXT DEFAULT '',
        streak INTEGER DEFAULT 0
    )
`)

// Word of the day table
db.exec(`
    CREATE TABLE wotd(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        wotd TEXT UNIQUE,
        day TEXT
    )
`)
export default db