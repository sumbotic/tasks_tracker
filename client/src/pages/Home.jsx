import { useEffect, useState } from "react";
import API from "../services/api";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Home() {

    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("all");
    const [sortOrder, setSortOrder] = useState("newest");

    const fetchTasks = async () => {
        try{
            const res = await API.get("/tasks");
            setTasks(res.data);
        }
        catch(error){
            console.log(error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const completedTasks = tasks.filter(
        (task) => task.completed
    ).length;

    const pendingTasks = tasks.filter(
        (task) => !task.completed
    ).length;

    const filteredTasks = tasks
    .filter((task) => {

        if(filter === "completed"){
            return task.completed;
        }

        if(filter === "pending"){
            return !task.completed;
        }

        return true;

    })
    .sort((a, b) => {

        if(sortOrder === "newest"){
            return new Date(b.createdAt) - new Date(a.createdAt);
        }

        return new Date(a.createdAt) - new Date(b.createdAt);

    });

    return(
        <div className="container">

            <h1 className="main-heading">
                Task Tracker
            </h1>

            <TaskForm fetchTasks={fetchTasks} />

            <div className="stats-container">

                <div className="stat-box">
                    <h3>Total</h3>
                    <p>{tasks.length}</p>
                </div>

                <div className="stat-box">
                    <h3>Completed</h3>
                    <p>{completedTasks}</p>
                </div>

                <div className="stat-box">
                    <h3>Pending</h3>
                    <p>{pendingTasks}</p>
                </div>

            </div>

            <div className="filter-buttons">

                <button onClick={() => setFilter("all")}>
                    All
                </button>

                <button onClick={() => setFilter("completed")}>
                    Completed
                </button>

                <button onClick={() => setFilter("pending")}>
                    Pending
                </button>

                <button onClick={() => setSortOrder("newest")}>
                    Newest
                </button>

                <button onClick={() => setSortOrder("oldest")}>
                    Oldest
                </button>

            </div>

            <TaskList
                tasks={filteredTasks}
                fetchTasks={fetchTasks}
            />

        </div>
    );
}

export default Home;