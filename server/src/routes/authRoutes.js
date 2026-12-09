import express from "express";

const router = express.Router()

router.post('/register', (req, res) =>{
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

router.post('/login', (req, res) =>{    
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

export default router