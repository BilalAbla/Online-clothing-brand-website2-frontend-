import React from 'react';

function LoginForm() {
  return (
    <form className="login-form">
      <label>
        Email:
        <input type="email" placeholder="Enter your email" required />
      </label>

      <label>
        Password:
        <input type="password" placeholder="Enter your password" required />
      </label>

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;
