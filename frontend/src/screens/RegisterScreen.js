import React, { useState } from 'react';
import axios from 'axios';

function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5000/api/users', { name, email, password });
      alert('Registration Successful! Ab Login karein.');
      localStorage.setItem('userInfo', JSON.stringify(data));
    } catch (error) {
      alert('Koshish nakam rahi!');
    }
  };

  return (
    <div className="form-container">
      <h2>Create Account</h2>
      <form onSubmit={submitHandler}>
        <input type="text" placeholder="Naam" onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default RegisterScreen;