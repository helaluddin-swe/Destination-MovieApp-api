import {BrowserRouter as Router,Routes,Route } from "react-router-dom"
import Home from "./pages/Home"
import Favourite from "./pages/Favourite"
import Navbar from "./components/Navbar"

const App = () => {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route>
          <Route path="/" element={<Home/>}/>
          <Route path="/favourite" element={<Favourite/>}/>
        </Route>
      </Routes>
    </Router>
  )
}

export default App
