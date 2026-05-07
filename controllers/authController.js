const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const SECRET = "healthtech_secret";

exports.register = async (req,res) => {

    const {name,email,password,role} = req.body;

    const hashedPassword = await bcrypt.hash(password,10);

    userModel.createUser(
        name,
        email,
        hashedPassword,
        role,
        (err) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message: "User Registered"
            });
        }
    );
};

exports.login = (req,res) => {

    const {email,password} = req.body;

    userModel.findUserByEmail(email, async (err,user) => {

        if(err || !user){
            return res.status(401).json({
                message: "Invalid Credentials"
            });
        }

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if(!match){
            return res.status(401).json({
                message: "Wrong Password"
            });
        }

        const token = jwt.sign(
            {
                id:user.id,
                role:user.role
            },
            SECRET,
            {expiresIn:'1d'}
        );

        res.json({
            token
        });
    });
};