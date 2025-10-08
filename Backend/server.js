import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import Todo from "./model/Todo.js";

const PORT = 3000;
const app = express();
app.use(cors());
app.use (express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(PORT , (req , res)=>{
    console.log(`server is connected at${PORT}`);
})
 mongoose.connect("mongodb://localhost:27017/todoDB")
 .then(()=>console.log("mongodb is connected"))
 .catch(err =>console.log(err));

 //for post

 app.post("/",async(req,res)=>{
    const todo = new Todo({text: req.body.text});
    console.log("Incoming body:", req.body);
    await todo.save();
    res.json(todo)
 })

//for get

app.get("/",async(req,res)=>{
    const todos = await Todo.find();
    res.json(todos)
});

//for update
app.put("/:id", async (req, res) => {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,  // ID from the URL
      req.body,       // data sent from client
      { new: true }   // return the updated document
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(updatedTodo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// for delete
app.delete("/:id",async(req,res)=>{
   await Todo.findByIdAndDelete(req.params.id);
    res.json({Message:"Todo Deleated"})
})