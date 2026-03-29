import React from 'react'
import { Link } from 'react-router-dom';

export default function Navbar () {
  return (
    <div>
<nav className="navbar navbar-expand-lg navbar-dark  fixed-top"
 style={{ backgroundColor: "rgb(153, 133, 160)" }}>
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Supar Market</Link>

    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown">
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNavDropdown">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link active" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">About</Link>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
            Category
          </a>
          <ul className="dropdown-menu">
           <li>
<Link className="dropdown-item" to="/cereals">
Cereals
</Link>
</li>

<li>
<Link className="dropdown-item" to="/spices">
Spices
</Link>
</li>

<li>
<Link className="dropdown-item" to="/vegetables">
Vegetables & Fruits
</Link>
</li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</nav>

    </div>
  )
}
