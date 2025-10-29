import React, { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [editingTodo, setEditingTodo] = useState(null); // 編輯用

  const handleAdd = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input }]);
    setInput("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    if (editingTodo && editingTodo.id === id) setEditingTodo(null);
  };

  const handleEdit = (todo) => {
    setEditingTodo({ ...(todo || {}) }); // 設置要編輯的任務
  };

  const handleSave = () => {
    console.log(todos.map((todo) =>
        todo.id === editingTodo.id ? { ...todo, text: editingTodo.text } : todo
      ));
    
    setTodos(
      todos.map((todo) =>
        todo.id === editingTodo.id ? { ...todo, text: editingTodo.text } : todo
      )
    );
    setEditingTodo(null);
  };

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App"
    style={{ padding: "30px", fontFamily: "sans-serif", backgroundColor: "#e8f1bbff", color: "black",
    minHeight: "100vh"}}>
      <h1>📝 Todo List</h1>

      {/* 搜尋 */}
      <input
        type="text"
        placeholder="搜尋任務..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "5px", marginBottom: "10px", width: "200px" }}
      />

      {/* 新增 */}
      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="輸入新任務..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ padding: "5px", marginRight: "5px" }}
        />
        <button onClick={handleAdd}>新增</button>
      </div>

      {/* 編輯框 (列表外統一控制) */}
      {editingTodo && (
        <div style={{ marginTop: "10px", border: "1px solid #ccc", padding: "10px" }}>
          <input
            value={editingTodo.text}
            onChange={(e) =>{
              console.log(editingTodo)
              setEditingTodo({ ...editingTodo, text: e.target.value })
            }}
            style={{ padding: "5px", marginRight: "5px", width: "200px" }}
          />
          <button onClick={handleSave}>儲存</button>
          <button onClick={() => setEditingTodo(null)} style={{ marginLeft: "5px" }}>
            取消
          </button>
        </div>
      )}

      {/* 任務列表 */}
      {JSON.stringify(todos)}
      {JSON.stringify(filteredTodos)}
      <ul style={{ marginTop: "20px" }}>
        {filteredTodos.map((todo) => (
          <li key={todo.id} style={{ marginTop: "10px" }}>
            {todo.text}
            <button
              onClick={() => handleEdit(todo)}
              style={{ marginLeft: "10px" }}
            >
              修改
            </button>
            <button
              onClick={() => handleDelete(todo.id)}
              style={{ marginLeft: "5px" }}
            >
              刪除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
