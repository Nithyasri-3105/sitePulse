const User = require("../models/user");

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

        const data = new User({
            name,
            email,
            password,
            role
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Registration successful",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error
        });
    }
};

module.exports = { registerUser };
