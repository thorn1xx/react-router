import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Posts = () => {

  const [posts, setPosts] = useState(null)

  const getPosts = async () => {
    try {
      let res = await fetch('https://jsonplaceholder.typicode.com/posts')
      let data = await res.json()
      setPosts(data)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getPosts()
  },[])

  return (
    <>
      <div className="container">
        <div className="boxs">
          {posts && posts.map((e) => (
            <div className="items" key={e.id}>
              <h2>Title: {e.title}</h2>
              <p>{e.body}</p>
            </div>
          ))}
        </div>
     </div>
    </>
  )
}
export default Posts