const cors = require('cors')
const express = require('express')
const app = express()

const { getWord } = require('./word.js');

app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173']
}))

// Routes
app.get('/word', async (req, res) =>{
    res.json({
                word: await getWord()
            });
})

app.listen(3000, () => {
    console.log('Server is up on port 3000');
})