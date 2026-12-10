import express from "express"
import getWord from '../js/word.js'
import db from "../db.js";
import cron from 'node-cron'
const router = express.Router()

let wordOfTheDay = "";

// Runs every 24 hours at midnight (00:00)
cron.schedule('0 0 * * *', async () => {
    wordOfTheDay = await getWord()
    const setWord = db.prepare(`INSERT INTO wotd(wotd, day) VALUES(?,?)`);
    setWord.run(wordOfTheDay, new Date().toISOString());
})


// Gets the word of the day if there isn't one
router.get('/word', async (req, res) =>{
    res.json({ word: wordOfTheDay });
    console.log("Request handled");
})

// Gets all the users who are in the database
router.get('/get-users', (req, res)=>{
    console.log(usersMap)
    res.json(usersMap);
})

// Update a user's streak
router.put('/update-streak/:id', (req, res) => {
    
})
export default router