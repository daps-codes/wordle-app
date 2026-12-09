import cors from 'cors'
import express from 'express'
import authRoutes from './routes/authRoutes.js'
import profileRoutes from './routes/profileRoutes.js'
import dataRoutes from './routes/dataRoutes.js'

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173']
}))


// Routes
app.use('/auth', authRoutes)
app.use('/profile', profileRoutes)
app.use('/data', dataRoutes)

app.listen(PORT, (e) => {
    console.log(e)
    console.log(`Server is up on port ${PORT}`);
})