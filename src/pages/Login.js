import React from 'react';
import LoginForm from '../components/LoginForm';
import '../styles/Login.css';

function Login() {
  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Login</h1>
        <LoginForm />
      </div>
    </div>
  );
}

export default Login;
