import { useEffect, useState } from "react";

function TaskFormModal({ show,onClose,onSubmit,task,currentUser }) {

    const initialStateTask = { title: "",introduction:"", description: "", status: "", priority: "", dueDate: "", createdAt: "",userId: currentUser.id };

    const [formData, setFormData] = useState(initialStateTask);
    const [ formInvalid,setFormInvalid ] = useState( null );

    const [ originalTask,setOriginalTask ] = useState(null);

    const handleValidations = () =>
    {
        let isFormValid = true;

        if( ! formData.title || formData.title.trim() === "" )
        {
            isFormValid = false;
        }
        if( ! formData.introduction || formData.introduction.trim() === "" )
        {
            isFormValid = false;
        }
        if( ! formData.description || formData.description.trim() === "" )
        {
            isFormValid = false;
        }
        if( ! formData.status || formData.status.trim() === "" )
        {
            isFormValid = false;
        }
        if( ! formData.priority || formData.priority.trim() === "" )
        {
            isFormValid = false;
        }
        if( ! formData.dueDate || formData.dueDate.trim() === "" )
        {
            isFormValid = false;
        }
        if( ! formData.createdAt || formData.createdAt.trim() === "" )
        {
            isFormValid = false;
        }

        setFormInvalid( ! isFormValid );
        return isFormValid;
    }

    const handleSubmit = () =>
    {
        if( ! handleValidations() ) return;

        const isSame =
        formData.title === originalTask?.title &&
        formData.introduction === originalTask.introduction &&
        formData.description === originalTask?.description &&
        formData.status === originalTask?.status &&
        formData.priority === originalTask?.priority &&
        formData.dueDate === originalTask?.dueDate &&
        formData.createdAt === originalTask.createdAt;

        if( isSame )
        {
            alert( "No Changes done, update not being done." );
            return false;
        }

        onSubmit(formData);
    };    

    useEffect( () =>
    {
        if( task )
        {
            setFormData(task);
            setOriginalTask(task);
        }
        else
        {
            setFormData(initialStateTask);
        }
    },[task] );

    useEffect(()=>{
        if( ! task )
        {
            setFormData(initialStateTask);
        }
    },[show])

    if( ! show ) return null;

    return (

        <>

            <div className="modal-backdrop fade show" onClick={onClose}></div>

            <div className="modal fade show d-block">

            <div className="modal-dialog modal-lg">

            <div className="modal-content">

            <div className="modal-header">
            <h5>{ formData?.id ? "Update":"Add" } Task</h5>
            <button
            className="btn-close"
            onClick={onClose}
            ></button>
            </div>

            <div className="modal-body">
                <div className="container">

                    { 
                        formInvalid &&
                            <div className="row mb-3">
                                <div className="col-md-12">
                                    <span className='text-bg-danger fw-bold p-2'>Form Invalid: All fields mandatory.</span>
                                </div>
                            </div>
                    }

                    <div className="row">
                        <div className="col-md-6">
                            <input
                                value={formData.title}
                                className='form-control mb-3'
                                placeholder='Enter title'
                                onChange={(e)=>setFormData({...formData,title:e.target.value})}
                            />


                            <input
                                value={formData.introduction}
                                placeholder='Enter introduction'
                                className='form-control mb-3'
                                onChange={(e)=>setFormData({...formData,introduction: e.target.value})}
                            />

                            <textarea
                                rows="6"
                                value={formData.description}
                                placeholder='Enter description'
                                className='form-control mb-3'
                                onChange={(e)=>setFormData({...formData,description: e.target.value})}
                            />
                        </div>
                        <div className="col-md-6">
                            <div className="mb-3">
                                <label htmlFor="taskStatus" className="form-label">Task Status:</label>
                                <select className="form-select"
                                    value={formData.status}
                                    onChange={(e)=>setFormData({...formData,status:e.target.value})}>
                                    <option value="">Choose Status</option>
                                    <option value="pending" >Pending</option>
                                    <option value="in-progress">In-progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label d-block fw-bold">Priority</label>

                                <div className="d-flex flex-wrap gap-3">
                                    <div className="form-check">
                                    <input className="form-check-input" type="radio" name="priority" id="high" value="high" 
                                            checked={formData.priority === "high"}
                                            onChange={(e) => setFormData({...formData, priority: e.target.value})} />
                                    <label className="form-check-label" htmlFor="high">High</label>
                                    </div>

                                    <div className="form-check">
                                    <input className="form-check-input" type="radio" name="priority" id="medium" value="medium"
                                            checked={formData.priority === "medium"}
                                            onChange={(e) => setFormData({...formData, priority: e.target.value})} />
                                    <label className="form-check-label" htmlFor="medium">Medium</label>
                                    </div>

                                    <div className="form-check">
                                    <input className="form-check-input" type="radio" name="priority" id="low" value="low"
                                            checked={formData.priority === "low"}
                                            onChange={(e) => setFormData({...formData, priority: e.target.value})} />
                                    <label className="form-check-label" htmlFor="low">Low</label>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="taskDueDate" className="form-label">Due Date:</label>
                                <input type='date'
                                    value={formData.dueDate}
                                    className='form-control mb-3'
                                    placeholder='Due Date'
                                    onChange={(e)=>setFormData({...formData,dueDate:e.target.value})}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="taskCreatedDate" className="form-label">Created Date:</label>
                                <input type='date'
                                    value={formData.createdAt}
                                    className='form-control mb-3'
                                    placeholder='Created Date'
                                    onChange={(e)=>setFormData({...formData,createdAt:e.target.value})}
                                />
                            </div>

                        </div>
                    </div>
                </div>

            </div>

            <div className="modal-footer">

            <button
                className={`btn ${ formData?.id ? "btn-warning":"btn-primary"}`}
                onClick={handleSubmit}
                >
                { formData?.id ? "Update":"Add" } Task
            </button>

            <button
                className="btn btn-secondary"
                onClick={onClose}
                >
                Cancel
            </button>

            </div>

            </div>

            </div>

            </div>

        </>

    )

}

export default TaskFormModal;
