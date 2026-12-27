import axios from "axios";

const API = "http://localhost:6001";

export const getTasks = (params ={}) =>{
    return axios.get(`${API}/tasks`,{
        params
    });
}

export const deleteTask = (taskId)=>{
    return axios.delete(`${API}/tasks/${taskId}`)
}

export const addTask = (taskItem) => {
    return axios.post(`${API}/tasks`,taskItem);
}

export const updateTask = (taskItem) => {
    return axios.put(`${API}/tasks/${taskItem?.id}`,taskItem);
}