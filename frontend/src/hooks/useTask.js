import { useContext } from "react";
import { TaskContext } from "../state/TaskContext";

const useTask = ()=>{
  const context = useContext(TaskContext)

  return context
}

export default useTask;