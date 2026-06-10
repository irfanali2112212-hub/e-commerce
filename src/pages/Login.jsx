import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [massage, setMassage] = useState("");

  const handleLogin = async () => {
    const responce = await fetch("http://localhost:5000/auth/login-user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });
    if (responce.ok) {
      const data = await responce.json();
      setMassage(data.message);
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
        <div className="login-sub-container1">
          <div className="box1">
            <div className="input-row1">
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
            <div className="input-row1">
              <label htmlFor="password">Password</label>
              <input
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                name="password"
                id="password"
              />
            </div>
            <button onClick={handleLogin}>Login</button>
            {massage ? (
              <>
                <h1>{massage}</h1>
              </>
            ) : (
              <></>
            )}
          </div>
          <div className="box1">
            {/* <img
              src="https://th.bing.com/th/id/OIP.Dc0kgF-5U5K9F-S2BorWCgHaEK?w=265&h=180&c=7&r=0&o=5&pid=1.7"
              alt="login-image"
            /> */}
          </div>
        </div>
      </div>
    </>
  );


}
export default Login;
