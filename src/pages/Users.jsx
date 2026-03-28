import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Users = () => {

  const [users, setUsers] = useState(null)

  const getUsers = async () => {
    try {
      let res = await fetch('https://jsonplaceholder.typicode.com/users')
      let data = await res.json()
      setUsers(data)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getUsers()
  },[])

  return (
    <>
      <div className="container">
        <div className="boxs">
          {users && users.map((e) => (
            <div className="items" key={e.id}>
              <h2>{e.name}</h2>
              <h3>Phone: {e.phone}</h3>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Users