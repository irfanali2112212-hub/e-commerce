import React, { useState } from "react";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [passowrd, setPassowrd] = useState("");
  const [message, setMessage] = useState(null);
  const handleRegister = async () => {
    const response = await fetch("http://localhost:5000/auth/register-user", {
        method:"POST",
        headers:{
             "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username:username,
            email:email,
            password:passowrd
        })
    });
    if(response.ok ){
        const data = await response.json()
        setMessage(data.message)
    }
    try {
    } catch (error) {
      console.log("Client Error : ", error.message);
    }
  };
  return (
    <>
      <div className="login-container">
        <h1>Register</h1>
        <div className="login-sub-container">
          <div className="box">
            <div className="input-row">
              <label htmlFor="name">Username</label>
              <input
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                name="username"
                id="username"
              />
            </div>
            <div className="input-row">
              <label htmlFor="email">Email</label>
              <input
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                name="email"
                id="email"
              />
            </div>
            <div className="input-row">
              <label htmlFor="password">Password</label>
              <input
                required
                value={passowrd}
                onChange={(e) => setPassowrd(e.target.value)}
                type="password"
                name="password"
                id="password"
              />
            </div>
            <button onClick={handleRegister}>Register</button>
            {message ? (
              <>
                <h1>{message}</h1>
              </>
            ) : (
              <></>
            )}
          </div>
          {/* <div className="box">
            '
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.8-cTh6Zb4RlmFFVD16VS9AHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="login-image"
            />
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Register;
