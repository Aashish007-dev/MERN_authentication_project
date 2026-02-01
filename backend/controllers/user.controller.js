import userModel from "../models/user.model.js";


export const getUserDataController = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await userModel.findById(userId);
        if(!user) {
            return res.status(404).json({success: false, message: "User not found"});
        }
        return res.status(200).json({success: true, message: "User data fetched successfully", 
            user:{
                name: user.name,
                isAccountVerified: user.isAccountVerified,

            }});
        
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}