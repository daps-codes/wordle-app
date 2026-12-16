import express from "express";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'

const router = express.Router()

router.post('/register', (req, res) =>{
    const {name, email, password } = req.body;
    
    //Encrypt the password
    const hashedPwd = bcrypt.hashSync(password, 8)

    //save the new user and hashed password to the database
    try{
        const insertUser = db.prepare(`INSERT INTO users(name, email, password, date_joined) VALUES(?,?,?,?)`)
        const result = insertUser.run(name, email, hashedPwd, new Date().toLocaleString().slice(0,10))
        
        const userID = result.lastInsertRowid;

        // Set default steak(0)
        const setStreak = db.prepare(`INSERT INTO streaks(user_id) VALUES(?)`)
        setStreak.run(userID)

        // Create a token and send back the token
        const token = jwt.sign({id: userID }, process.env.JWT_SECRET, {expiresIn: '24h'})
        res.json({ token })
    }catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
})

router.post('/login', (req, res) =>{    
    const  { email, password } = req.body

    try{
        //Gets a user that has the matching email and hasn't been deleted
        const getUser = db.prepare(`SELECT * FROM users WHERE email = ? AND isDeleted = 0`)
        const user = getUser.get(email)

        // guard condition: if there is no user
        if(!user){
            return res.status(404).send({message: "User not found."})
        }

        const passwordIsValid = bcrypt.compareSync(password, user.password)

        // Password not matching
        if(!passwordIsValid){
            return res.status(401).send({message: "Invalid password."})
        }

        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '24h'})
        res.json({ token })
    }catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
})

export default router