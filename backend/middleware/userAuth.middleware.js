import jwt from "jsonwebtoken";

 const userAuthMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({success: false, message: "Unauthorized"});
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(decoded.id){
            req.body.userId = decoded.id;

        }else{
            return res.status(401).json({success: false, message: "Unauthorized"});
        }
        next();
        
    } catch (error) {
        return res.status(400).json({success: false, message: error.message});
    }
}

export default userAuthMiddleware;