import React from 'react';
import './App.css'
import { TodoContextProvider } from './Context/TodoContext'
import Form from './Components/Form.jsx'
import TodoItems from './Components/TodoItems.jsx';

function App() {
  const [Todo, setTodo] = React.useState([]);

  function addTodo(todo) {
    setTodo((previoustodo) => (
      [{ id: Date.now(), ...todo }, ...previoustodo]
    ));
  }

  function updateTodo(id, todo) {
    setTodo((previousTodo) =>
      previousTodo.map((todoItem) =>
        todoItem.id === id ? todo : todoItem
      )
    )
  }

  function deleteTodo(id) {
    setTodo((previoustodo) =>
      previoustodo.filter((item) => item.id !== id)
    )
  }

  function toggleComplete(id) {
    setTodo((previousTodo) =>
      previousTodo.map((todoItem) =>
        todoItem.id === id ? { ...todoItem, completed: !todoItem.completed } : todoItem
      )
    )
  }

  React.useEffect(() => {
    if (Todo.length > 0) localStorage.setItem("todos", JSON.stringify(Todo))
  }, [Todo])

  React.useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))
    if (todos && todos.length > 0) setTodo(todos)
  }, [])

  return (
    <TodoContextProvider value={{ Todo, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className='bg-gray-600 min-h-screen py-8'>
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className='text-2xl font-bold text-center mb-8 mt-2'>Todo App</h1>
          <div className='mb-4'>
            <Form />
          </div>
          <div className='flex flex-wrap gap-y-3'>
            {Todo.map((todo) => (
              <div key={todo.id} className='w-full'>
                <TodoItems todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoContextProvider>
  )
}

export default App