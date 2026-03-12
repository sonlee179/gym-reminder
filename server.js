const express=require("express")

const bodyParser=require("body-parser")

const routes=require("./routes/routes")

const app=express()

app.set("view engine","ejs")

app.use(bodyParser.urlencoded({extended:true}))

app.use(express.static("public"))

app.use("/",routes)

app.listen(3000,()=>{

console.log("Server running http://localhost:3000")

})