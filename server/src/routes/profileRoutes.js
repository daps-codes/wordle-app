import express from 'express'
import db from '../db.js'
const router = express.Router()

// get user data
router.get('/', (req, res) => {
    const getData = db.prepare(`SELECT * FROM users where id = ?`);
    const userID = req.userId;
    const userData = getData.get(userID);
    
    // removes password field before sending to front end
    delete userData.password
    
    //adds streak field
    const getStreak = db.prepare(`SELECT streak FROM streaks WHERE user_id = ?`)
    const streak = getStreak.get(userID)
    userData.streak = streak.streak;

    //send profile data
    res.json(userData)
})


// update a user profile
router.put('/:id', (req,res)=>{
    const { name, email, pp_url } = req.body
    const { id }= req.params

    const updateUser = db.prepare(`UPDATE users SET name = ?, email = ?, profile_pic_url = ? WHERE id = ?`);
    updateUser.run(name, email, pp_url, id)

    res.json({message: "Profile updated."})
})

//"Delete" a user profile
router.put('/delete/:id',(req, res)=>{
    const { id } = req.params
    const { isDeleted } = req.body
    const deleteUser = db.prepare(`UPDATE users SET isDeleted = ? WHERE id = ?`)
    deleteUser.run(isDeleted, id)

    res.json({message: "Profile deleted."})
})

export default router