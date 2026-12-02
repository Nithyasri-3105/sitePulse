const User = require("../models/user");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const dotenv=require("dotenv")
dotenv.config();

const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

           if (!name || !email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "All fields must be filled"
            });
        }

        const existinguser = await User.findOne({ email });

        console.log(existinguser);

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Already user exists",
                data: email
            });
        }
const hasedpassword = await bcrypt.hash(password, 10)
        const data = new User({
            name,
            email,
            password:hasedpassword,
            role
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Registration successful",
            data: data
        });

    } catch (error) {
        if (error.message === "validationError") {
            res.status(409).json({
                success: false,
                message: "INVALID",
                data: error.message
            })
        }

        if (error.code === 11000) {
            res.status(409).json({
                success: false,
                message: "Email already exists"

            })
        }
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
};



const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Email not found"
            });
        }

        const validpassword = await bcrypt.compare(password, user.password);

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password Incorrect"
            });
        }

        if (user.role !== role) {
            return res.status(400).json({
                success: false,
                message: "Incorrect Role"
            });
        }

        const token=jwt.sign({
            id:user._id
    },
process.env.JWT_SECRET,{
    expiresIn:"1d"
});
console.log(token);
        res.status(200).json({
            success: true,
            message: "Login Successful",
            token:token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Login Failed"
        });
    }
};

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
module.exports = { registerUser,loginUser ,getClients};
