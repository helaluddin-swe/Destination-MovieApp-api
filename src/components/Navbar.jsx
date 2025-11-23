import {Link} from "react-router-dom"
import "../css/Navbar.css"

const Navbar = () => {
  return (
    <div className="main">
      <div>Movie App</div>
      <div className="link"> 
        <Link to="/">
        Home
      </Link>
       <Link to="/favourite">
        Favourites
      </Link>
      </div>
    </div>
  )
}

export default Navbar
