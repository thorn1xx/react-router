import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Todo = () => {

  const [todo, setTodo] = useState(null)

  const getTodo = async () => {
    try {
      let res = await fetch('https://jsonplaceholder.typicode.com/todos')
      let data = await res.json()
      setTodo(data)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTodo()
  },[])

  return (
    <>
      <div className="container">
        <div className="boxs">
          {todo && todo.map((e) => (
            <div className="items" key={e.id}>
              <h2>Title: {e.title}</h2>
              <h3>Todo: {e.completed ? "Done" : "Not done"}</h3>
            </div>
          ))}
        </div>
     </div>
    </>
  )
}
export default Todo