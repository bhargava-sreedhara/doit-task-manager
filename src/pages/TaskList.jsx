
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useAuth } from "../context/AuthContext";

import { addTask, getTasks, updateTask } from '../services/tasks-service';
import TaskItem from '../components/TaskItem';

import './TaskList.css';
import { toast, ToastContainer } from 'react-toastify';
import Filters from '../components/Filters';
import Loader from '../components/Loader';
import TaskFormModal from '../components/TaskFormModal';

function TaskList() {

    const [ tasks,setTasks ] = useState([]);

    const [selectedTask, setSelectedTask] = useState(null);

    const [loading, setLoading] = useState(false);

    const [ showModal,setShowModal] = useState(false);
    const { currentUser } = useAuth();    

    const [ filters,setFilters ] = useState({ status: "",priority: "",searchTerm: "" });
    const [ searchTerm,setSearchTerm ] = useState("");

    const fetchTasks = async (params) =>{
        if (!currentUser?.id) return;

        setLoading(true);

        params = { ...params,userId: currentUser.id };

        try
        {
            const tasksResp = await getTasks(params);
            setTasks(tasksResp.data);
        }
        finally
        {
            setLoading(false);
        }
    }

    const handleOpenModal = useCallback((task = null) =>
    {
        setSelectedTask(task);
        setShowModal(true);
    },[]);
    const handleCloseModal = useCallback(() => {
        setShowModal(false);
        setSelectedTask(null);
    },[]);

    const handleSubmitTask = useCallback(async (data) =>
    {
        if( data.id )
        {
            await updateTask(data);
        }
        else
        {
            await addTask(data);
        }

        notify(data);

        fetchTasks({ ...buildFilters(filters) });

        setShowModal(false);
        setSelectedTask(null);
    },[]);

    const notify = (taskItem) => {
        const toastMessage = taskItem?.id ? "Task Updated" : "Task Added";

        toast(toastMessage,
        {
            autoClose: 3000,
        });
    };

    const buildFilters = (filters) => {
    const activeFilters = {};

    if (filters.status) activeFilters.status = filters.status;
    if (filters.priority) activeFilters.priority = filters.priority;
    if (filters.searchTerm) activeFilters.title_like = filters.searchTerm;
    if (filters.searchTerm) activeFilters.introduction_like = filters.searchTerm;

    return activeFilters;
    };

    useEffect(() => {
        const savedFilters = localStorage.getItem("taskFilters");

        if (savedFilters) {
            setFilters(JSON.parse(savedFilters));
            setSearchTerm( JSON.parse(savedFilters).searchTerm );
        }
    }, []);

    useEffect(() =>
    {
        if( ! currentUser ) return;

        localStorage.setItem("taskFilters", JSON.stringify(filters));
        fetchTasks(buildFilters(filters));
    },[filters, currentUser]);

    const showFilters = useMemo(()=>{
        return tasks.length > 0 || ( filters.status || filters.priority || filters.searchTerm );
    },[tasks,filters])

  return (
    <>

        <ToastContainer />

        {
            loading && (
            <Loader />
        )}

        <div className="container mt-3 mb-3">

            {
                showFilters &&
                <Filters filters={filters} setFilters={setFilters} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            }

            {
                ! loading && ! tasks.length &&
                <div className="row mt-4 text-center">
                    <div className="col-12"><span className='text-bg-secondary fw-bold rounded p-2'>No&nbsp;{showFilters ? "Matching ":""}Tasks Found.</span></div>
                </div>
            }

            <div className="row">
                {
                    ! loading && 
                    tasks.map((task)=>(
                        <TaskItem key={task.id} task={task} onTaskDeleted={fetchTasks} onEditClick={handleOpenModal} />
                    ))
                }
            </div>
        </div>

        <TaskFormModal
            show={showModal} onClose={handleCloseModal} onSubmit={handleSubmitTask} task={selectedTask} currentUser={currentUser}
        />

        <div className="addTaskBtnDiv me-1">
            <button type="button" className="btn btn-primary" onClick={()=>(handleOpenModal())}>
            <i className="bi bi-plus"></i>&nbsp;Add Task
            </button>
        </div>

    </>
  )
}

export default TaskList;
