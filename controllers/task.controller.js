const Task=require("../models/task.model");

let taskCache={
    data:null,
    timestamp:null
};


const getAllTasks=async(req,res)=>{
    try{

        if(
            taskCache.data &&
            Date.now() - taskCache.timestamp<60000
        ){
            return res.status(200).json({
                source:"cache",
                tasks:taskCache.data
            });
        }
        const tasks =await Task.find();
        taskCache.data=tasks;
        taskCache.timestamp=Date.now();

        res.status(200).json({
            source:"database",
            tasks
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};



const createTask=async(req,res)=>{
    try{
        const {title,description,status,priority,userId}=req.body;

    if (!title || !userId) {
      return res.status(400).json({
        message: "title and userId are required"
      });
    }


        const task=await Task.create( {title,
  description,
  status,
  priority,
  userId});
         taskCache.data=null;
         taskCache.timestamp=null;

         res.status(201).json(task);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};





const updateTask=async(req,res)=>{
    try{

    const task = await Task.findByIdAndUpdate(req.params.id,req.body,{new:true});
    taskCache.data=null;
    taskCache.timestamp=null;

    res.status(200).json(task);

}catch(error){
    res.status(500).json({
        message:error.message
    });
}
};





const deleteTask=async(req,res)=>{
    try{

        const task=await Task.findByIdAndDelete(req.params.id);

        taskCache.data=null;
        taskCache.timestamp=null;

        res.status(200).json({message:"task deleted sucessfully"});

       }catch(error){
        res.status(500).json({
            message:error.message
        });
       }
       };



       module.exports={
        getAllTasks,
        createTask,
        updateTask,
        deleteTask


       };