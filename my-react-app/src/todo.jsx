import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { task: "" },
  });

  // استرجاع المهام المحفوظة عند أول تحميل
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  // حفظ المهام في localStorage كلما تتغير
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const onSubmit = (data) => {
    if (!data.task.trim()) return; // منع المهام الفارغة
    setTasks([...tasks, data.task]);
    reset();
  };

  return (
    <form
      className="container sm:mx-auto w-[90%] md:w-1/3 bg-white flex flex-col items-center p-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1 className="text-center text-2xl font-bold mb-4">TODO APP</h1>

      {tasks.length > 0 ? (
        tasks.map((t, index) => (
          <div
            key={index}
            className="w-full mb-2 p-2 text-center flex justify-center items-center"
          >
            <h3>Your Task: {t}</h3>
            <button
              type="button"
              className="ml-2 text-red-500 hover:text-red-700"
              onClick={() => setTasks(tasks.filter((_, i) => i !== index))}
            >
              <i className="fas fa-trash"></i>
            </button>
          </div>
        ))
      ) : (
        <p className="text-gray-500 mb-4">No Tasks Added</p>
      )}

      <input
        {...register("task")}
        type="text"
        className="border-2 border-black w-full mb-4 p-2"
        placeholder="Add your task here"
      />

      <button
        className="bg-purple-500 text-white p-2 w-1/3 rounded hover:bg-purple-400"
        type="submit"
      >
        Add Task
      </button>
    </form>
  );
}

export default Todo;
