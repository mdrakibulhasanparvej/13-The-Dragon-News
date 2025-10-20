import React, { use } from "react";
import { Link, NavLink } from "react-router-dom";
import userPng from "../assets/user.png";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logout } = use(AuthContext);
  const handleLogout = () => {
    logout()
      .then(() => {
        // alert("Sign-out successful.");
        toast.success("🎉 Log out successful!", {
          position: "top-right",
          autoClose: 2000,
          theme: "colored",
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="flex">
      <div className="navbar-start">{user && user.displayName}</div>
      <div className="navbar-center gap-5 text-accent">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="navbar-end gap-3 flex items-center">
        <span>
          <img
            className="w-12 h-12 rounded-full"
            src={user ? user.photoURL : userPng}
            alt="user_png"
          />
        </span>
        {user ? (
          <button onClick={handleLogout} className="btn">
            Logout
          </button>
        ) : (
          <Link to="/auth/login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
