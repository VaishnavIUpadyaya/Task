"use client";
import { useTaskStore } from "../store/taskStore";

export default function Summary() {
  const tasks = useTaskStore((state) => state.tasks);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;
  const pending = total - completed;

  return (
    <div className="bg-zinc-800 min-h-screen flex flex-col items-center justify-center text-white">
    <div className="p-2 flex flex-col gap-4 bg-black p-10 rounded-lg shadow-lg">
      <h1 className="text-purple-300 text-5xl ">Task Summary</h1>

      <p className="text-white font-bold">Total Tasks: {total}</p>
      <p className="text-white font-bold">Completed: {completed}</p>
      <p className="text-white font-bold">Pending: {pending}</p>
    </div></div>
  );
}
