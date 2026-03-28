import React from 'react'
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <>
    <div className="err">
      <h1>Ошибка 404</h1>
      <div className="errtbtn">
      <Link to={"/"}>ПЕРЕЙТИ НА ГЛАВНУЮ</Link>
      </div>
    </div>
    </>
  )
}

export default Error