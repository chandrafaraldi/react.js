import { useState } from "react";

function TodoList() {
    const [input, setInput] = useState("")
    const [todo, setTodo] = useState([])

    const addTodo = () => {
        if (input.trim() === "") return;
        setTodo([...todo, input]);
        setInput("");
    };

    const deleteTodo = (index) => {
        setTodo(todo.filter((_, i) => i !== index));
    };
    return (
        <>
            <h1>Todo List</h1>
            <input
                type="text"
                placeholder="tambah aktivitas"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={addTodo}>Tambah</button>
            <ul>
                {todo.map((item, index) => (
                    <li key={index}>
                        {item}{' '}
                        <button onClick={() => deleteTodo(index)}>Hapus</button>
                    </li>
                
                ))}
            </ul>
        </>
    );
}

export default TodoList 
