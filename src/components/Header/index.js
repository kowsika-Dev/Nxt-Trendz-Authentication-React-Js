// Write your JS code here
import './index.css'

const Header = () => (
  <div className="header-bg-container">
    <img src="" alt="" className="nxt-trendz-logo" />
    <ul>
      <li className="header-content">Home</li>
      <li className="header-content">Products</li>
      <li className="header-content">Cart</li>
    </ul>
    <div>
      <button type="button" className="logout-button">
        Logout
      </button>
    </div>
  </div>
)

export default Header
