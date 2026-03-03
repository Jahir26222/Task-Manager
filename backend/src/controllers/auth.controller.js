const userModel = require('../models/auth.model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function userRegister(req, res) {

    const { email, username, password } = req.body

    const isAlreadyRegistered = await userModel.findOne({
        $or: [
            { email },
            { username }
        ]
    })

    if (isAlreadyRegistered) {
        return res.status(400).json({
            message: "User already exists with this account"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        },
        process.env.JWT_SECRET,
        { expiresIn: "2d" }
    )

    res.cookie("token", token)

    res.status(201).json({
        message: "Registered Successfully",
        user: {
            username: user.username,
            email: user.email
        }
    })

}

async function userLogin(req, res) {

    const { email, password } = req.body

    const user = await userModel.findOne({ email }).select("+password")

    if (!user) {
        return res.status(401).json({
            message: "Invalid credential"
        })
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password)

    if (!isPasswordCorrect) {
        return res.status(401).json({
            message: "Invalid credential"
        })
    }

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        },
        process.env.JWT_SECRET,
        { expiresIn: "2d" }
    )

    res.cookie("token", token)

    res.status(200).json({
        message: "Logged in Successfully",
        user: {
            username: user.username,
            email: user.email
        }
    })


}

async function userLogOut(req, res) {

    try {
        res.clearCookie("token")

        return res.status(200).json({
            success: true,
            message: "Logged out successfully bhai!"
        });
    } catch (error) {
        console.log("Error in logout controller", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
   
}



module.exports = { userRegister, userLogin , userLogOut}