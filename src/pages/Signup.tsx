import React, { useState } from 'react';

type Props = { onSignup: (name: string, email: string, pw: string, phone: string) => void };

const Signup: React.FC<Props> = ({ onSignup }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <div className="page">
      <h1>Create Account</h1>
      <p>Join us for the best grooming experience</p>
      <form onSubmit={(e) => { e.preventDefault(); onSignup(name, email, password, phone); }}>
        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
