import jwt from 'jsonwebtoken'

const publicPaths = ['/word']

function authMiddleware(req, res, next){
    if(publicPaths.includes(req.path)){
        return next();
    }
    const token = req.headers['authorization']

    if(!token){ res.status(401).json({message: "No token provided"})}

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err){
            return res.status(401).json({message: "Invalid token"})
        }

        req.userId = decoded.id
        next()
    })
}

export default authMiddleware