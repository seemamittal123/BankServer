import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setLogin } from "../redux/nameRedux";
const Login = () => {
  const [toggle, setToggle] = useState(true);
  const [email, setEmail] = useState("");
  const [pass, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passError, setPasswordError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleEmail = (value) => {
    setEmail(value);
    setEmailError("");
  };

  const handlePassword = (value) => {
    setPassword(value);
    setPasswordError("");
  };
  const handleLogin = () => {
    if (!email) setEmailError("email is required");
    if (!pass) setPasswordError("password is required");
    if (!email || !pass) return;
    dispatch(setLogin());
    navigate("/");
  };
  return (
    <div>
      <div className="inner-container">
        <div className="login-box">
          <div className="img-section">
            <div className="cover"></div>
            <div className="text-section">
              <h2>Forge Transformation at scale</h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nulla
                placeat laudantium distinctio, culpa atque est error. Quas
                nostrum, sint impedit fugit magnam dicta hic quos quaerat nihil
                dolorum,
              </p>
            </div>
          </div>
          <div className="login-section">
            <h2>Welcome to Froge-X</h2>
            <div className="form">
              <h3>Sign in to your account</h3>
              <div className="input-wrapper">
                <input
                  type="email"
                  placeholder="Enter Email "
                  onChange={(e) => handleEmail(e.target.value)}
                  value={email}
                />
                <p>{emailError}</p>
              </div>
              <div className="input-wrapper">
                <div className="input-box">
                  <input
                    type={toggle ? "password" : "text"}
                    placeholder="Enter password "
                    onChange={(e) => handlePassword(e.target.value)}
                    value={pass}
                  />
                  {toggle ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="20px"
                      viewBox="0 -960 960 960"
                      width="20px"
                      fill="#111"
                      onClick={() => setToggle(!toggle)}
                    >
                      <path d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="20px"
                      viewBox="0 -960 960 960"
                      width="20px"
                      fill="#111"
                      onClick={() => setToggle(!toggle)}
                    >
                      <path d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z" />
                    </svg>
                  )}
                  <p>{passError}</p>
                </div>
              </div>
              <Link to="/forgot-password">Forgot password?</Link>
              <button className="btn" onClick={handleLogin}>
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
