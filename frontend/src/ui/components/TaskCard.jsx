const TaskCard = ({ task , handleDelete ,handleUpdate }) => {
  return (
    <div
      className="bg-[#b1a889] border border-[#AEB784] 
      shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] 
      p-5 rounded-2xl flex justify-between items-center transition"
    >
      <div>
        <h3
          className={`font-medium text-[#41431B] tracking-wide transition ${
            task.completed
              ? "line-through text-[#41431B]/50"
              : ""
          }`}
        >
          {task.title}
        </h3>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => handleUpdate(task._id)}
          className="px-3 py-1 rounded-lg 
          bg-[#41431B] text-white text-sm 
          hover:bg-[#2f3112] transition duration-300"
        >
       <i className="ri-check-fill"></i>
        </button>

        <button
          onClick={() => handleDelete(task._id)}
          className="px-3 py-1 rounded-lg 
          border border-[#41431B] 
          text-[#41431B] text-sm 
          hover:bg-[#41431B] hover:text-white 
          transition duration-300"
        >
          <i className="ri-delete-bin-line"></i>
        </button>
      </div>
    </div>
  );
};

export default TaskCard;