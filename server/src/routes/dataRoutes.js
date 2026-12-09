import express from "express"
import getWord from '../js/word.js'

const router = express.Router()

let wordOfTheDay = "";

// Gets the word of the day if there isn't one
router.get('/word', async (req, res) =>{
    res.json({
                word: wordOfTheDay == "" ? wordOfTheDay = await getWord() : wordOfTheDay
            });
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