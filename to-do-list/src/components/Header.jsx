import { NavLink } from 'react-router-dom'
import logo from '../assets/image.png'

const Header = () => {
  const linkClass = ({ isActive }) =>
    isActive ? 'font-bold' : 'hover:underline'

  return (
    <header className="sticky top-0 z-50 bg-blue-500 shadow-md">
      <div className="flex justify-between items-center py-2 px-4">
        <NavLink to="/" className="flex items-center gap-2">
          <img src={logo} alt="logo" className="h-6 w-6" />
          <span>TO-DO-APP</span>
        </NavLink>
        <ul className="flex gap-8 py-2 px-4">
          <li>
            <NavLink to="/" className={linkClass} end>App</NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass}>About</NavLink>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header