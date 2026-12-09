import cors from 'cors'
import express from 'express'
import authRoutes from './routes/authRoutes.js'
import profileRoutes from './routes/profileRoutes.js'
import dataRoutes from './routes/dataRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173']
}))


// Routes
app.use('/auth', authRoutes)
app.use('/profile', authMiddleware, profileRoutes)
app.use('/data', authMiddleware, dataRoutes)

app.listen(PORT, () => {
    console.log(`Server is up on port ${PORT}`);
})