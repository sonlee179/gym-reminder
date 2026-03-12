const User = require("../models/User");

exports.register = async (req,res)=>{

    try{

        const user = new User({

            username:req.body.username,
            password:req.body.password

        });

        await user.save();

        res.redirect("/");

    }catch{

        res.send("Lỗi đăng ký");

    }

};

exports.login = async (req,res)=>{

    const user = await User.findOne({

        username:req.body.username,
        password:req.body.password

    });

    if(user){

        res.redirect("/dashboard");

    }else{

        res.send("Sai tài khoản");

    }

};