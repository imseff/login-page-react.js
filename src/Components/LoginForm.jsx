import { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import styles from "./LoginForm.module.css";
import bgImage from "../assets/20944201.jpg"

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Username:", username);
    console.log("Password:", password);
    
  };

  return (
    <div className={styles.container}>
      <div className={styles.imgContainer}>
        <img className={styles.img} src={bgImage} alt="" />
      </div>
      <form onSubmit={handleSubmit}>
        <h1>Login</h1>

        <div className={styles.inputBox}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <FaUser className={styles.icons}/>
        </div>

        <div className={styles.inputBox}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <FaLock className={styles.icons}/>
        </div>

        <div className={styles.rememberForgot}>
          <label><input type="checkbox" />Remember me</label>
          <Link to="/forgot-password" className={styles.forgotLink}>
            Forgot Password?
          </Link>
        </div>

        <button type="submit">Login</button>

        <div className={styles.register}>
          <p>Don't have an account?</p>
          <Link to="/register" className={styles.registerLink}>
            Register
          </Link>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
