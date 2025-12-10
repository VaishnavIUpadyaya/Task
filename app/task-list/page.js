"use client";
import { useTaskStore } from "../store/taskStore";
import { useRouter } from 'next/navigation';
export default function TaskList() {
  const { tasks, toggleTask, deleteTask } = useTaskStore();
const router = useRouter();
  return (
    <div className="bg-zinc-800 min-h-screen flex flex-col items-center justify-center text-white">
        <div className="flex flex-col gap-4 bg-black p-10 rounded-lg shadow-lg">
      <h1 className="text-5xl text-purple-400">Task List</h1>

      {tasks.length === 0 && <p>No tasks added yet.</p>}

      <ul>
        {tasks.map((t) => (
          <li key={t.id} className=" mb-10">
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTask(t.id)}
            />
            <span style={{ marginLeft: 10, textDecoration: t.done ? "line-through" : "none", color: t.done ? "gray" : "white" }}>
              {t.title}
            </span>

            <button
                  className="bg-purple-400 p-2 rounded-2xl"

              onClick={() => deleteTask(t.id)}
              style={{ marginLeft: 10 }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <button 
      className="bg-purple-400 p-2 rounded-2xl"
      onClick={async(event)=>router.push('/summary')}>Summary</button></div>
    </div>
  );
}
