import express from "express"
import getWord from '../js/word.js'
import db from "../db.js";
import cron from 'node-cron'
const router = express.Router()

let wordOfTheDay = "";

// Runs every 24 hours at midnight (00:00)
cron.schedule('0 0 * * *', async () => {
    let alreadyExists = false;
    
    //Checks that the word fetched is not already in the DB
    do{
        wordOfTheDay = await getWord()
        const checkWord = db.prepare(`SELECT wotd FROM wotd WHERE wotd = ?`);
        const word = checkWord.get(wordOfTheDay);

        // If we get a table entry, toogle boolean flag to true
        if(word){
            alreadyExists = true;
        }else{
            alreadyExists = false;
        }

    }while(alreadyExists)

    const setWord = db.prepare(`INSERT INTO wotd(wotd, day) VALUES(?,?)`);
    setWord.run(wordOfTheDay, new Date().toISOString());
})


// Gets the word of the day 
router.get('/word', (req, res) =>{
    res.json({ word: wordOfTheDay });
    console.log("Request handled");
})

// Gets all the users who are in the database
router.get('/get-users', (req, res)=>{
    const getUsers = db.prepare(`SELECT * FROM users`)
    const users = getUsers.all();

    res.json(users);
})

// Update a user's streak
router.put('/update-streak/:id', (req, res) => {
    
})
export default router