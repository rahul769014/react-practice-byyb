
import React, { useState } from 'react'

const Todo = () => {
    // 1. STATE (App Memory):
    // 'newTodo' stores the text you are currently typing in the input box.
    const [newTodo, setNewTodo] = useState('')
    // 'todos' stores the full list of todo items as an array of objects.
    // Note: There is no API or database fetch here; all data stays in React state.
    const [todos, setTodos] = useState([])

    // 2. ADD TODO (Runs when you submit the form or click "Add Todo"):
    const handleSubmit = (e) => {
        // Stop the browser from reloading the page on form submit
        e.preventDefault();

        // Only add a todo if the input is not empty
        if (newTodo) {
            // Create a new array with all old todos + the new todo object at the end
            setTodos([...todos, { text: newTodo, completed: false }])
            // Clear the input box after adding the todo
            setNewTodo('')
        }
    }

    // 3. TOGGLE LINE-THROUGH (Runs when you click the "Delete" button):
    const handleDelete = (index) => {
        // Make a copy of the todos array
        const newTodos = [...todos]
        // Flip 'completed' for the clicked item (false -> true, or true -> false)
        newTodos[index].completed = !newTodos[index].completed
        // Save the updated list in state so React updates the screen
        setTodos(newTodos)
    }

    return (
        <div>

            <h1>Todo App</h1>

            {/* Form sends data to handleSubmit when you press Enter or click Add Todo */}
            <form onSubmit={handleSubmit}>

                {/* Controlled input:
                    - value={newTodo} displays whatever is stored in 'newTodo' state
                    - onChange updates 'newTodo' state on every keystroke */}
                <input
                    type="text"
                    placeholder='Add new todo'
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)} />
                <button type='submit'>Add Todo</button>
            </form>

            {/* 4. DISPLAY DATA (Reads the 'todos' state and shows each item on screen): */}
            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        {/* If todo.completed is true, draw a line through the text */}
                        <span
                            style={{ textDecoration: todo.completed ? 'line-through' : "none" }}>

                            {todo.text}

                        </span>
                        {/* Send this item's position (index) to handleDelete when clicked */}
                        <button onClick={() => handleDelete(index)}>

                            Delete

                        </button>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default Todo