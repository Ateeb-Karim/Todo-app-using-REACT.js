import React from "react";
import { useTodo } from "../Context/TodoContext";

function TodoItems({ todo }) {
    const [istodo, setIsTodo] = React.useState(false)
    const [todomsg, setTodoMsg] = React.useState(todo.todomsg)
    const { updateTodo, deleteTodo, toggleComplete } = useTodo()

    function editTodo() {
        updateTodo(todo.id, { ...todo, todomsg: todomsg })
        setIsTodo(false)
    }

    console.log("Received todo:", todo)

    return (
        <div className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300 text-black ${todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
            }`}>
            <input
                type="checkbox"
                className="cursor-pointer"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${istodo ? "border-black/10 px-2" : "border-transparent"
                    } ${todo.completed ? "line-through" : ""}`}
                value={todomsg}
                readOnly={!istodo}
                onChange={(e) => setTodoMsg(e.target.value)}
            />
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={() => {
                    if (todo.completed) return
                    if (istodo) {
                        editTodo()
                    } else {
                        setIsTodo((prev) => !prev)
                    }
                }}
                disabled={todo.completed}
            >
                {istodo ? "💾" : "✏️"}
            </button>
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </div>
    )
}

export default TodoItems