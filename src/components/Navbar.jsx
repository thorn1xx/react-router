import React from 'react'
import { Link } from "react-router-dom";

const links = [
    {url: '/', name: 'Главная страница'},
    {url: '/users', name: 'Пользователи'},
    {url: '/posts', name: 'Посты'},
    {url: '/todo ', name: 'Дела'},
]

const Navbar = () => {
  return (
    <>
        <nav className="nav">
            <ul className="list">
                {links.map((link) => (
                    <li key={link.url}>
                        <Link to={link.url} className="link">{link.name}</Link>
                    </li>
                ))}
            </ul>
        </nav>
    </>
  )
}

export default Navbar