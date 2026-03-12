class PriorityQueue {

constructor(){

this.data=[]

}

enqueue(item){

this.data.push(item)

this.data.sort((a,b)=>new Date(a.time)-new Date(b.time))

}

dequeue(){

return this.data.shift()

}

getAll(){

return this.data

}

}

module.exports=PriorityQueue