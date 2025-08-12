import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {IoIosLogOut} from 'react-icons/io'
import './index.css'

const Header = props => {
  const handleLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <div className="app-header">
      <Link to="/" className="menu-links">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="logo"
        />
      </Link>
      <ul className="nav">
        <li className="nav-item">
          <Link to="/" className="menu-links">
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/jobs" className="menu-links">
            Jobs
          </Link>
        </li>
        <li>
          <button
            type="button"
            className="logout-button-lg"
            onClick={handleLogout}
          >
            Logout
          </button>
          <button
            type="button"
            className="logout-button-sm"
            onClick={handleLogout}
          >
            <IoIosLogOut />
          </button>
        </li>
      </ul>
    </div>
  )
}
export default withRouter(Header)
