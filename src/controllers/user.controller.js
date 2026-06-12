const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { encrypt } = require('../utils/encryption');
require('dotenv').config();

exports.signup = async (req, res) => {
    try {
        const { name, email, password, phone, age } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const encryptedPhone = encrypt(phone);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            phone: encryptedPhone,
            age
        });

        await newUser.save();
        res.status(201).json({ message: 'User created successfully', user: { name, email } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                userId: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.status(200).json({
            message: "login successful",
            token
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const updates = { ...req.body };
        delete updates.password; 

        if (updates.email) {
            const existingUser = await User.findOne({ email: updates.email });
            if (existingUser && existingUser._id.toString() !== req.userId) {
                return res.status(400).json({ message: 'Email already in use' });
            }
        }

        if (updates.phone) {
            updates.phone = encrypt(updates.phone);
        }

        const user = await User.findByIdAndUpdate(req.userId, updates, { new: true, runValidators: true }).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User updated successfully', user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ user });
        console.log("UserId:", req.userId);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
