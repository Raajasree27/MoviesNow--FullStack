//sequel
require('dotenv').config();
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/userModel');
const authMiddleware = require('../middlewares/authMiddleware');

// Register a new user
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ where: { email } });
        if (userExists) {
            return res.send({
                success: false,
                message: "User Already Exists"
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.send({ success: true, message: "User Registered Successfully" });

    } catch (error) {
        res.send({
            success: false,
            message: error.message,
        });
    }
});

// Login user
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.send({
                success: false,
                message: "User not found"
            });
        }

        // Compare passwords
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.send({
                success: false,
                message: "Invalid Password"
            });
        }

        // Create JWT token
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.send({ success: true, message: "Login Successful", data: token });

    } catch (error) {
        res.send({
            success: false,
            message: error.message,
        });
    }
});

// Get current user
router.get('/get-current-user', authMiddleware, async (req, res) => {
    try {
        const user = await User.findByPk(req.userId, {
            attributes: { exclude: ['password'] }
        });

        res.send({
            success: true,
            message: "User Fetched Successfully",
            data: user
        });

    } catch (error) {
        res.send({
            success: false,
            message: error.message,
        });
    }
});

module.exports = router;
