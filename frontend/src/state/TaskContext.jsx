import { createContext, useState } from "react";

import { getTasks, createTask, deleteNote , updateTask} from '../api/task.api'

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);


  const handlegetTask = async () => {

    try {
      const response = await getTasks()
      setTasks(response.task)

    } catch (error) {
      console.log(error)
    }

  }

  const handleCreate = async (title) => {

    try {
      const response = await createTask(title)
      
      if (response && response.task) {
      setTasks((prevTasks) => [...prevTasks, response.task]);
    } 
  }
    catch (error) {
      throw error
    }
  }

  const handleDelete = async (id) => {

    try {
      await deleteNote(id)
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.error("Delete fail:", error);
    }

  }

  const handleUpdate= async (id) =>{
    try {
      const response = await updateTask(id)
      setTasks(tasks.filter((task) => task));
    } catch (error) {
      throw error
    }
  }

  return (
    <TaskContext.Provider value={{ tasks, setTasks, handlegetTask, handleCreate, handleDelete ,handleUpdate }}>
      {children}
    </TaskContext.Provider>
  );
};