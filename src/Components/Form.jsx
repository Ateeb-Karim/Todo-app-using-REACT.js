import React from "react";
import { useTodo } from "../Context/TodoContext";

function Form() {
    const [todo, setTodo] = React.useState('')

    const { addTodo } = useTodo()

    function addTask(e) {
        e.preventDefault()
        if (!todo) return;
        addTodo({ id: Date.now(), todomsg: todo, completed: false })
        setTodo('')
        console.log(todo)
    }

    return (
        <>
            <form onSubmit={addTask} className="flex">
                <input type="text" placeholder="enter task to add"
                    className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                    value={todo}
                    onChange={(e) => setTodo(e.target.value)}
                />
                <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                    Add
                </button>
            </form>
        </>
    )
}

export default Form