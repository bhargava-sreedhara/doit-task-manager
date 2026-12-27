
import { toast } from 'react-toastify';
import { deleteTask } from '../services/tasks-service';
import './TaskItem.css';

function TaskItem({ task,onTaskDeleted,onEditClick }) {

  const todayDate = new Date();
  todayDate.setHours(0,0,0,0);

  const dueDate = new Date(task.dueDate);

  const isOverDue = dueDate < todayDate && task.status !== "completed";

  const deleteTaskConfirmed = async (taskId) =>{
    await deleteTask(taskId);
    notify();
  }

  const deleteClicked = (taskId)=>{
    const isConfirmed = window.confirm("Are you sure you want to delete this task ?");
    if( isConfirmed )
    {
        deleteTaskConfirmed(taskId)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);

    return date.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric"
    });
  };

  const notify = () => {
    toast.info("Task deleted !", {
      onClose: () => {
        onTaskDeleted();
      },
      autoClose: 3000,
    });
  };

  return (
            <div className="col-12 col-md-6 col-lg-4 mb-3">
            <div className="card shadow h-100">
                <div className="card-header task-header-flex">
                    <span>{task.title}</span>
                    <span>
                    <span className='text-bg-warning p-1 me-2'><i className="bi bi-pencil c-pointer" role="button" onClick={()=>onEditClick(task)}></i></span>
                    <span className='text-bg-danger p-1'><i className="bi bi-trash c-pointer" role="button" onClick={()=>deleteClicked(task.id)}></i></span>
                    </span>
                </div>
                <div className="card-body scroll-container">
                    <span className={`statusDisplay px-1 py-1 mt-1 me-2 rounded ${task.status === "completed" ? "text-bg-success" : task.status === "in-progress" ? "text-bg-warning": "text-bg-danger"}`}>{task.status.charAt(0).toUpperCase() + task.status.slice(1)}</span>
                    <h5>{task.introduction}</h5>
                    <p>{task.description}</p>
                </div>
                <div className="card-footer task-footer-flex pe-2">
                    <span className='fw-bold text-bg-info px-1 py-1'>{task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
                    <span>
                      { isOverDue && <span className='fw-bold text-danger me-1'>⚠️ OverDue</span> }
                      <span className='fw-bold'><span className='text-muted'>Due Date:</span>&nbsp;{formatDate(task.dueDate)}</span>
                    </span>
                </div>
            </div>
            </div>

  )
}

export default TaskItem