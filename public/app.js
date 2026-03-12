function checkReminder(){

const cards=document.querySelectorAll(".time")

const now=new Date()

cards.forEach(c=>{

const t=new Date(c.innerText)

if(Math.abs(now-t)<60000){

alert("Đến giờ tập luyện!")

}

})

}

setInterval(checkReminder,60000)