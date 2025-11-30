import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../../assets/logo.png";
import "./index.scss";

function Header() {
  return (
    <div className='header'>
        <Link to="/" className="logo-link">
          <img src={logo} alt="Unicarioca Logo"/>
        </Link>
        <h1 className="brand-title">Unicarioca Bookstore</h1>
        <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/livros">Livros</Link></li>
        </ul>        
    </div>
  )
}

export default Header
