
import axios from "axios";

const API = "http://localhost:6001";

export const loginUser = ( email,password ) =>
{
    return axios.get(`${API}/users`,{
        params: { email,password }
    });
}

export const saveUser = (userData) =>
{
    return axios.post(`${API}/users`,userData);
}
export const checkEmailExists = ( email ) =>
{
    return axios.get(`${API}/users`,{
        params: { email }
    })
}