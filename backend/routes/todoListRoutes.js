import express from "express"
import todoList from "../models/todoList.js"
 
const Router = express.Router()

//displaying tasks
Router.get("/",async(req,res)=>{
    try {
        const todo=await todoList.find()
        res.json(todo)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})


//add new task
Router.post("/",async(req,res)=>{
    console.log("Recieved: ",req.body)
    const todo=new todoList({text:req.body.text})
    try {
        const newtodo= await todo.save()
        res.status(201).json(newtodo)
    } catch (error) {
        console.log("Save error: ",error)
        res.status(400).json({message:error.message})
    }
})


//updating todo
Router.patch("/:id",async(req,res)=>{
    try {
        const todo= await todoList.findById(req.params.id)
        if(!todo) return res.status(404).json({message:"Todo not Found"});
        if(req.body.text!==undefined){
            todo.text=req.body.text;
        }
        if(req.body.completed!==undefined){
            todo.completed=req.body.completed;
        }
        const updatedTodo= await todo.save()
        res.json(updatedTodo) 
    } catch (error) {
        res.status(400).json({message:error.message})
    }
})


// delete a todo
Router.delete("/:id",async(req,res)=>{
    try {
        await todoList.findByIdAndDelete(req.params.id)
        res.json({message:"Todo Deleted"})   
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})

export default Router;