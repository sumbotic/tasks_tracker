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
        try{
            const confirmDelete = window.confirm("Are you sure?");

        if(!confirmDelete){
            return;
        }
        await API.delete(`/tasks/${id}`);
        fetchTasks();
        }
        catch(error){
            console.log(error);
        }
    };

    return(
        <>
            <h2>All Tasks</h2>
            {
                tasks.length===0
                ?
                <p>No Tasks Available</p>
                :
                tasks.map((task) => (
                    <div key={task._id}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <p>
                            Status:
                            {
                                task.completed
                                ?
                                " Completed"
                                :
                                " Pending"
                            }
                        </p>

                        <button onClick={()=>handleUpdate(task._id)}>
                            {
                                task.completed?
                                "Mark Pending"
                                :
                                "Mark Completed"
                            }
                        </button>

                        <button onClick={()=>handleDelete(task._id)}>
                            Delete
                        </button>

                        <hr />
                    </div>
                ))
            }
        </>
    );
}

export default TaskList;