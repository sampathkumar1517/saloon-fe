import React, { useState } from 'react';

type Props = { onLogin: (email: string, pw: string) => void };

const Login: React.FC<Props> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="page">
      <h1>Welcome Back</h1>
      <p>Login to book your appointment</p>
      <form onSubmit={(e) => { e.preventDefault(); onLogin(email, password); }}>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
