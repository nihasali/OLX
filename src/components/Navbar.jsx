import React, { useContext, useEffect, useRef } from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import { auth } from '../firebase';
import { useAuth } from "../components/AuthContext";


export default function Navbar() {
  const {user} = useAuth();
  const navigate = useNavigate();
  const auth = getAuth();

  const handlelogout = async(e)=>{
    try{
      await signOut(auth);
      alert('logging out')
      navigate('/login')
    }catch(error){
      console.log('logout error :',error)
      alert('failed to logout ,try again.')
    }
  }


  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to='/'>
        <h1 className="logo">OLX</h1></Link>
        <select className="location-dropdown">
          <option>Andaman & Nicobar Islands</option>
          <option>Delhi</option>
          <option>Mumbai</option>
        </select>
        <div className="search-box">
          <input type="text" placeholder='Search "Mobiles"' />
          <button className="search-btn">🔍</button>
        </div>
      </div>
      
      

      <div className="navbar-right">
        <select className="language-dropdown">
          <option>English</option>
          <option>Hindi</option>
        </select>

        <div className="profile-menu">
          <div className="profile-icon">👤 </div>
          <div className="dropdown-content">
            <Link >{user ? (user.displayName || user.email) : "Guest"}</Link>
            <Link >My Ads</Link>
            <Link >Favorites</Link>
            <Link >Settings</Link>
            {user && (
            <div onClick={handlelogout} style={{ cursor: "pointer", color: "red" ,margin:'10px',marginLeft:'12px'}}>logout</div>)}
          </div>
        </div>

        {user ? (
          <>
            <Link to="/sell">
              <button className="sell-btn">+ SELL</button>
            </Link>
          </>
        ) : (
          <Link to="/login">
            <button className="sell-btn">Login</button>
          </Link>
        )}
      </div>
    </nav>
  );
}
