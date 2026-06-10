const express=require("express");
const router=express.Router();

const{
    getAllTasks,
    createTask,
    updateTask,
    deleteTask
}=require("../controllers/task.controller");

router.post("/",createTask);
router.get("/",getAllTasks);
router.put("/:id",updateTask);
router.delete("/:id",deleteTask);


module.exports=router;