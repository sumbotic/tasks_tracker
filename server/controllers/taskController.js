const Task = require("../models/Task");

const getTasks = async(req,res)=>{
    try{
        const tasks = await Task.find();
        res.status(200).json(tasks); 
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const createTask = async(req,res)=>{
    try{
        const task = await Task.create({
            title: req.body.title,
            description: req.body.description
        });
        res.status(201).json(task);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const updateTask = async(req,res)=>{
    try{
        const task = await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({
                message:"Task Not Found"
            });
        }
        task.completed = !task.completed;
        const updatedTask = await task.save();
        res.status(200).json(updatedTask);
    }
    catch(error){
        res. status(500).json({
            message: error.message
        });
    }
};

const deleteTask = async(req,res)=>{
    try{
        const task = await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({
                message:"Task Not Found"
            });
        }
        await task.deleteOne();
        res.status(200).json({
            message:"Task Deleted"
        });
    }
    catch(error){
        res. status(500).json({
            message:error.message
        });
    }
};

module.exports = {getTasks, createTask, updateTask, deleteTask};