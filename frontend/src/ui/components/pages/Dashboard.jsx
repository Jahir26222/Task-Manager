import { useEffect, useState } from "react";
import useTask from "../../../hooks/useTask";
import Navbar from "../Navbar";
import TaskCard from "../TaskCard";

const Dashboard = () => {
  const { handlegetTask , tasks , handleCreate , handleDelete , handleUpdate} = useTask()

  const [title, setTitle] = useState("");

  useEffect(() => {
    handlegetTask();
    
  }, );

  const addTask = async (title)=>{
     
    await handleCreate(title)


  }

  return (
    <div className="min-h-screen bg-[#41431B]">
      <Navbar />

      <div className="max-w-3xl mx-auto p-6">
        
        {/* Add Task Section */}
        <div className="bg-[#b1a889] p-6 rounded-2xl shadow-[0_25px_70px_-25px_rgba(0,0,0,0.5)] mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Add new task..."
              className="flex-1 px-4 py-3 rounded-xl bg-[#E3DBBB] 
              border border-[#AEB784] 
              focus:border-[#41431B] focus:ring-1 focus:ring-[#41431B] 
              outline-none transition shadow-inner"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button
              onClick={() => {
                addTask({ title });
                setTitle("");
              }}
              className="px-6 rounded-xl bg-[#41431B] text-white font-medium 
              hover:bg-[#2f3112] transition duration-300"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.map((task, idx) => (
              <TaskCard
              key={task._id}
              task={task}
              handleUpdate={handleUpdate}
              handleDelete ={handleDelete}
              />
         
          ))}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;