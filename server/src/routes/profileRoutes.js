import express from 'express'
import db from '../db.js'
const router = express.Router()

// get user data
router.get('/', (req, res) => {
    const getData = db.prepare(`SELECT * FROM users where id = ?`)
})


// update a user profile
router.put('/:id', (req,res)=>{

})

//"Delete" a user profile
router.delete('/:id',(req, res)=>{

})

export default router