import express from "express"
import getWord from '../js/word.js'
import db from "../db.js";
import cron from 'node-cron'
const router = express.Router()

let wordOfTheDay = "";

async function retrieveWord(){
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
    setWord.run(wordOfTheDay, new Date().toLocaleString().slice(0,10));
    console.log(`The word of the day is ${wordOfTheDay}`)
}

// Runs every 24 hours at midnight (00:00)
cron.schedule('0 0 * * *', () => {
    retrieveWord()
})

// Checks if it's past midnight and there's still no word of the day
const now = new Date();
if(now.getHours() > 0 && wordOfTheDay == "" ){
   retrieveWord();
}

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
router.put('/update-streak', (req, res) => {
    const { won } = req.body

    //if the user won, increase the streak by 1
    if(won){
        // Gets the old streak
        const getStreak = db.prepare(`SELECT streak FROM streaks WHERE user_id = ?`)
        const streak = getStreak.get(req.userId)

        //Gets date
        const date = new Date();
        const today = date.toLocaleString().slice(0,10)

        //  checks if it's the user's first time
        if(streak.last_correct_day == ''){ // first time
            // Updates the streak
            const newStreak = Number(streak.streak) + 1;
            const updateStreak = db.prepare(`UPDATE streaks SET streak = ?, last_correct_day = ? WHERE user_id = ?`)
            updateStreak.run(newStreak, today, req.userId)
        }else{ // if not first time, check if their last correct day was yesterday
            date.setDate(date.getDate() - 1)
            date.toLocaleString();
            const yesterday = date.toLocaleString().slice(0,10);
            // if the user was correct yesterday
            if(streak.last_correct_day ==  yesterday){
                // Updates the streak
                const newStreak = Number(streak.streak) + 1;
                const updateStreak = db.prepare(`UPDATE streaks SET streak = ?, last_correct_day = ? WHERE user_id = ?`)
                updateStreak.run(newStreak, today, req.userId);
            }else{
                // restarts the streak
                const updateStreak = db.prepare(`UPDATE streaks SET streak = ?, last_correct_day = ? WHERE user_id = ?`)
                updateStreak.run(1, today, req.userId)
            }
        }
    }else{ // if the user loses, rest to 0
        const updateStreak = db.prepare(`UPDATE streaks SET streak = ? WHERE user_id = ?`)
        updateStreak.run(0, req.userId)
    }

    res.json({message: "The streak has been updated"})
})
export default router