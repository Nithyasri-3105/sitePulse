const User = require("../models/user");
const getClients = async (req, res) => {
    try {
        const clients = await User.find({ role: "Client" })
            .select("-password");

        res.status(200).json({
            success: true,
            data: clients
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to get clients"
        });
    }
};

const getclientbyId=async(req,res)=>{
    try{
    const userdata=await User.findById(req.user.id).select("-password")
    res.status(200).json({
            success: true,
            message: "data fetched",
            data: userdata
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
module.exports = { getClients,getclientbyId};
