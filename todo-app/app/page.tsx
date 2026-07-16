'use client';

import { useState } from "react";

type Todo = {
  task: string,
  status: boolean
}



export default function Home() {

  const [Todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState<string>("");

  return (
    <>
      <h1 className="text-4xl p-10 text-center">Welcome User</h1>
      <>
        <h1>Add Todo</h1>
        <input type="text" name="todo" id="todo" placeholder="Add todo" value={text} 
          onChange={(e) => {
            setText(e.target.value);
          }}
        />
        <button onClick={() => {
          setTodos((todos: Todo[]) => ([...todos, {
            task: text,
            status: false,
          }]));
          setText("");
        }}>Add Todo</button>
      </>
      <h2 className="text-4xl text-center italic">Current Todos</h2>
      <div className="mx-auto py-10 text-xl">
        <ul>
          {Todos.map((todo, idx) => (
            <li key={idx} className="py-1 border my-1 px-2 rounded">
              <h4 className="">Task: {todo.task}</h4>
              <hr />
              <h4 className="">Status: {todo.status 
              ? <span className="text-green-400">Completed</span> 
              : <span className="text-amber-400">Still in progress</span>}</h4>
              <button className="w-full text-center border my-2 rounded cursor-pointer bg-linear-256 via-indigo-900 from-red-400 to-blue-500"
                onClick={() => {
                  const newTodos = Todos.filter((_, index) => (index != idx));
                  setTodos([...newTodos]);
                }}
              >Task Done</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
