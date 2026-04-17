import { Link } from "react-router-dom"

const NavBar = () => {
  return (
    <ul>
        <li><Link to={`/`}>home</Link></li>
    </ul>
  )
}

export default NavBar
