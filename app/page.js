"use client";
import { useState } from "react";
import { useTaskStore } from "./store/taskStore";
import { useRouter } from 'next/navigation';
export default function AddTask() {
  const [title, setTitle] = useState("");
  const addTask = useTaskStore((state) => state.addTask);
const router = useRouter();
  return (
    <div className="bg-zinc-800 min-h-screen flex flex-col items-center justify-center">
   <div className="flex flex-col gap-4 bg-black p-10 rounded-lg shadow-lg">
      <h1 className="text-purple-300 text-5xl font-bold ">Add Task</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
       className="p-10 w-250  text-white rounded-md bg-zinc-900 border border-purple-300 "
      />

      <button
        onClick={() => {
          if (title.trim() === "") return;
          addTask(title);
          setTitle("");
          
        }}
        className=" ml-10 p-2 text-white bg-purple-600 rounded-2xl "
      >
        Add
      </button>
      <button
        onClick={() => {
          router.push('/task-list');
          
        }}
        className=" ml-10 p-2 text-white bg-purple-600 rounded-2xl "
      >
        Go to Task List
      </button></div>
    </div>
  );
}
