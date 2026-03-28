import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Error from "./pages/Error"
import Home from "./pages/Home"
import Posts from "./pages/Posts"
import Todo from "./pages/Todo"
import Users from "./pages/Users"

function App() {

  return (
    <>

     <Navbar />
     <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/users" element={<Users />}/>
        <Route path="/posts" element={<Posts/>}/>
        <Route path="/todo" element={<Todo/>}/>
        <Route path="*" element={<Error/>}/>
     </Routes>
    </>
  )
}

export default App
