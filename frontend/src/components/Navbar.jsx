import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaTasks } from "react-icons/fa"; 
import "./navbar.css";

const Navbar = () => {
  const [showProfile, setShowProfile] = useState(false);
  const [name, setName] = useState("John Doe");
  const [age, setAge] = useState(25);

  const toggleProfile = () => setShowProfile(!showProfile);

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    // alert(`Profile Updated:\nName: ${name}\nAge: ${age}`);
    setShowProfile(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo"><FaTasks className="navbar-icon" />
      </div>

      <ul className="navbar-links">
        <li>
          <Link to="/">HOME</Link>
        </li>
        <li>
          <Link to="/posts">POST</Link>
        </li>
        <li>
        <Link to="/about">ABOUT</Link>
        </li>
      </ul>

      <div className="navbar-profile">
        <button className="btn profile-btn" onClick={toggleProfile}>
          Profile
        </button>

        {showProfile && (
          <div className="profile-dropdown">
            <form onSubmit={handleProfileUpdate}>
              <label>
                Name:
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label>
                Age:
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </label>
              <button type="submit" className="btn save-btn">
                Save
              </button>
            </form>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
