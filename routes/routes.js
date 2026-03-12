const express = require("express")

const router = express.Router()

const userController = require("../controllers/userController")
const scheduleController = require("../controllers/scheduleController")

router.get("/", (req,res)=>{
res.render("login")
})

router.get("/register",(req,res)=>{
res.render("register")
})

router.get("/dashboard",scheduleController.getAll)

router.get("/create",scheduleController.createPage)

router.get("/edit/:id",scheduleController.editPage)

router.post("/update/:id",scheduleController.update)

router.post("/create",scheduleController.create)

router.get("/delete/:id",scheduleController.delete)

router.post("/login",userController.login)

router.post("/register",userController.register)

module.exports = router