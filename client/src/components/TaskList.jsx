import API from "../services/api";

function TaskList({tasks, fetchTasks}){

    const handleUpdate = async(id)=>{
        try{
            await API.put(`/tasks/${id}`);
            fetchTasks();
        }
        catch(error){
            console.log(error);
        }
    };

    const handleDelete = async(id) => {

        const confirmDelete = window.confirm(
            "Are you sure?"
        );

        if(!confirmDelete){
            return;
        }

        try{
            await API.delete(`/tasks/${id}`);
            fetchTasks();
        }
        catch(error){
            console.log(error);
        }
    };

    return(
        <>
            <h2 className="tasks-heading">
                All Tasks
            </h2>

            {
                tasks.length === 0
                ?
                <p>No Tasks Available</p>
                :
                tasks.map((task) => (
                    <div
                        key={task._id}
                        className="task-card"
                    >

                        <h3>{task.title}</h3>

                        <p>{task.description}</p>

                        <p
                            className={
                                task.completed
                                ?
                                "completed-status"
                                :
                                "pending-status"
                            }
                        >
                            {
                                task.completed
                                ?
                                "Completed"
                                :
                                "Pending"
                            }
                        </p>

                        <button
                            className="complete-btn"
                            onClick={() =>
                                handleUpdate(task._id)
                            }
                        >
                            {
                                task.completed
                                ?
                                "Mark Pending"
                                :
                                "Mark Completed"
                            }
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() =>
                                handleDelete(task._id)
                            }
                        >
                            Delete
                        </button>

                    </div>
                ))
            }
        </>
    );
}

export default TaskList;