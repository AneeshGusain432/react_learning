import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {removeTodo, updateTodo} from '../features/todo/todoSlice'

function Todos() {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()
    const [editId, setEditId] = useState(null)
    const [editText, setEditText] = useState("")


  return (
    <>
        <div className="text-xl font-bold mb-4">Todos</div>
      <ul className="list-none">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
          >
            {editId === todo.id ? (
              <input
                className="text-black px-2 py-1 rounded w-full mr-2"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <div className="text-white flex-grow">{todo.text}</div>
            )}

            {editId === todo.id ? (
              <button
                onClick={() => {
                  dispatch(updateTodo({ id: todo.id, text: editText }))
                  setEditId(null)
                  setEditText("")
                }}
                className="bg-green-500 text-white py-1 px-3 rounded ml-2 hover:bg-green-600"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => {
                  setEditId(todo.id)
                  setEditText(todo.text)
                }}
                className="bg-yellow-500 text-white py-1 px-3 rounded ml-2 hover:bg-yellow-600"
              >
                Edit
              </button>
            )}

            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              className="text-white bg-red-500 border-0 py-1 px-4 ml-2 hover:bg-red-600 rounded text-md"
            >
              🗑
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todos