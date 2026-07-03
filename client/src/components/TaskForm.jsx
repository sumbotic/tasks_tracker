import {useState} from "react";
import API from "../services/api";
import {ToastContainer, toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function TaskForm({fetchTasks}){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(title.trim()===""){
            toast.error("Title cannot be empty");
            return;
        }
        if(description.trim() === ""){
            toast.error("Description cannot be empty");
            return;
        }
        try{
            await API.post("/tasks", {
                title, description
            });
            toast.success("Task Added");
            setTitle("");
            setDescription("");
            if(fetchTasks){
                fetchTasks();
            }
        }
        catch(error){
            toast.error("Error adding task");
            console.log(error);
        }
    };

    return(
        <>
        
            <ToastContainer/>
            <form onSubmit = {handleSubmit}>
                <input
                    type = "text"
                    placeholder = "Enter Task Title"
                    value={title}
                    onChange = {(e)=>setTitle(e.target.value)}
                    className="task-input"
                />
                <br/><br/>
                <textarea
                    placeholder = "Enter Description"
                    value = {description}
                    onChange = {(e)=>setDescription(e.target.value)}
                    className="task-textarea"
                />
                <br/><br/>
                <button type = "submit"
                    className="add-btn"
                >
                    Add Task
                </button>
            </form>
        
        </>
    );
}

export default TaskForm;