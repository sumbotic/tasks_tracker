import {useEffect, useState} from "react";
import API from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Home(){
    const[tasks, setTasks] = useState([]);
    const fetchTasks = async() => {
        try{
            const response = await API.get("/tasks");
            setTasks(response.data);
        }
        catch(error){
            console.log(error);
        }
    };
    
    useEffect(()=>{
        fetchTasks();
    }, []);

    return (
        <>
            <h1>Task Tracker</h1>
            <TaskForm fetchTasks={fetchTasks}/>
            <TaskList tasks={tasks} fetchTasks={fetchTasks}/>
        </>
    );
}

export default Home;