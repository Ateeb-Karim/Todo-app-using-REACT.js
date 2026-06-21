import React from "react";

export const TodoContext = React.createContext({
    Todo: [
        {
            id: 1,
            todoMsg: "",
            completed: false
        }
    ],
    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
})

export const TodoContextProvider = TodoContext.Provider;

export const useTodo = () => {
    return React.useContext(TodoContext)
}