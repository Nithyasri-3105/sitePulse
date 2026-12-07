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


const updateclientprofile=async(req,res,next)=>{
    try{
        const {id,name,email}=req.body;
        const update ={}


        if(id===undefined){
            return res.status(400).json({
                success:false,
                message:"need id to verify"
            })
        }
        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
       

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success:false,
                message:"no valid data"
            })
        }
const updatedclient=await User.findByIdAndUpdate(
    id,
    update,
    {
        new:true,
        runValidators:true
    }).select("-password")
     res.status(200).json({
        success:true,
        message:"data fetched successfully",
        data:updatedclient

    })

}
catch(error){
    next(error);
}
}

module.exports = { getClients,getclientbyId,updateclientprofile};
