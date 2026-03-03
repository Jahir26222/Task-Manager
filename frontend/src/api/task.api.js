
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/task/",
    withCredentials: true
})



export async function getTasks() {

    try {
        const response = await api.get("/get-task")
         return response.data 
    } catch (error) {
        throw error
    }

}

export async function createTask(title) {
    try {
        const response = await api.post('/create-task', title)

        return response.data
        
    } catch (error) {
        throw error
    }
    
}

export async function deleteNote(id){
    try {
        const response = await api.delete(`/delete/${id}`)
        return response.data
    } catch (error) {
        throw error
    }
}

export async function updateTask(id){
    try {
        const response = await api.put(`/status/${id}`)
        return response.data
    } catch (error) {
        throw error
    }
}
// export const getTasks = () => api.get("/task/get-tasks");
// export const createTask = (data) => api.post("/task/create-tasks", data);
// export const updateTask = (id, data) =>
//     api.put(`/task/status/${id}`, data);
// export const deleteTask = (id) =>
//     api.delete(`/task/delete/${id}`);