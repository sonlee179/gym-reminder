const Schedule = require("../models/Schedule")
const PriorityQueue = require("../utils/PriorityQueue")



exports.getAll = async (req,res)=>{

try{

const keyword=req.query.keyword

let query={}

if(keyword){

query.exercise={$regex:keyword,$options:"i"}

}

const schedules=await Schedule.find(query)

const pq=new PriorityQueue()

schedules.forEach(s=>pq.enqueue(s))

const sorted=pq.getAll()

res.render("dashboard",{schedules:sorted})

}catch{

res.send("Lỗi tải dữ liệu")

}

}



exports.createPage=(req,res)=>{

res.render("create")

}



exports.create=async(req,res)=>{

try{

const schedule=new Schedule({

exercise:req.body.exercise,
image:req.body.image,
time:req.body.time

})

await schedule.save()

res.redirect("/dashboard")

}catch{

res.send("Dữ liệu không hợp lệ")

}

}



exports.editPage=async(req,res)=>{

const schedule=await Schedule.findById(req.params.id)

res.render("edit",{schedule})

}



exports.update=async(req,res)=>{

await Schedule.findByIdAndUpdate(req.params.id,{

exercise:req.body.exercise,
time:req.body.time

})

res.redirect("/dashboard")

}



exports.delete=async(req,res)=>{

await Schedule.findByIdAndDelete(req.params.id)

res.redirect("/dashboard")

}