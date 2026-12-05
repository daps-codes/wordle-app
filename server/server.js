const cors = require('cors')
const express = require('express')
const app = express()

const { getWord } = require('./word.js');


// Variables
let wordOfTheDay = "";
let usersMap = new Map();

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173']
}))

// Routes
app.get('/word', async (req, res) =>{
    res.json({
                word: wordOfTheDay == "" ? wordOfTheDay = await getWord() : wordOfTheDay
            });
            console.log("Request handled");
})

app.post('/register', (req, res) =>{
    const currentUsers = usersMap.size;
    const user = req.body;
    let alreadyExists = false;
    //console.log("User",user);
    if(currentUsers == 0){
        console.log("Empty Database. Added a user!");
        usersMap.set(currentUsers, user);
    }else{
        
        for(let entry of usersMap.values()){
            if((entry.username == user.username || entry.email == user.email)){
                alreadyExists = true;
            }       
        }

        if(!alreadyExists){
            console.log("New User added")
            usersMap.set(currentUsers, user)
            res.sendStatus(200);
        }else{
            console.log("User already existssss");
            res.sendStatus(302);
        }
    }
})

app.post('/login', (req, res) =>{    
    const currentUsers = usersMap.size;
    const user = req.body;
    let loggedIn = false;

    if(currentUsers == 0){
        console.log("Empty Database. Please register.");
    }else{
        
        for(let entry of usersMap.values()){
            
            if((entry.username == user.username || entry.email == user.email) && entry.password == user.password){
                loggedIn = true;
                res.json(entry)
            }       
        
        }

        if(loggedIn){
            //res.sendStatus(200);
            console.log("Logged In successfully.")
        }else{
            res.sendStatus(404);
            console.log("Invalid credentials.")
        }
    }
    
})

app.get('/get-users', (req, res)=>{
    console.log(usersMap)
    res.json(usersMap);
})

app.listen(3000, () => {
    console.log('Server is up on port 3000');
})