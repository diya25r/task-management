const mongoose=require("mongoose");
const taskSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    status:{
        type:String,
        default:"pending"
    },
    priority:{
        type:String,
        default:"Medium"
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }

});


taskSchema.index({userId:1});

taskSchema.index({
    status:1,
    priority:1
});

module.exports=mongoose.model("Task",taskSchema);