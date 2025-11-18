import { useState } from 'react'
import './index.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* Header with the navbar */}
    <header className="bg-blue-300">
      <nav className="flex container mx-auto justify-between items-center py-5">
        <a href="index.html" class="logo flex items-center">
          <img
            src="IMAGE/logo.png"
            alt="Charity Minds logo"
            className="h-10 w-auto mr-2"
          />
          <h1 className="font-bold italic text-lg">Charity Minds</h1>
        </a>
        <ul className="flex gap-5 text-red-800 font-bold">
          <li>
            <a href="login.html">Login</a>
          </li>
          <li>
            <a href="register.html">Register</a>
          </li>
          <li>
            <a href="dashboard.html">Dashboard</a>
          </li>
        </ul>
      </nav>
    </header>

    <main className="auth-content">
      <form id="register-form">
        {/* <!-- Single message area for all form errors --> */}
        <p id="message" class="text-center text-sm mt-3 mb-4"></p>

        <div className="grouped">
          <div className="form-group">
            <label for="firstName">First Name:</label>
            <input type="text" id="firstName" placeholder="John" />
          </div>

          <div className="form-group">
            <label for="lastName">Last Name:</label>
            <input type="text" id="lastName" placeholder="Wick" />
          </div>
        </div>

        <div className="form-group">
          <label for="username">Username:</label>
          <input type="text" id="username" placeholder="johnwick" />
        </div>

        <div className="grouped">
          <div className="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" placeholder="john@wick.com" />
          </div>

          <div className="form-group">
            <label for="phone">Phone:</label>
            <input type="tel" id="phone" placeholder="+254712345678" />
          </div>
        </div>

        <div className="form-group">
          <label for="dob">Date of Birth:</label>
          <input type="date" id="dob" />
        </div>

        <div className="form-group">
          <label for="gender">Gender:</label>
          <select id="gender">
            <option value="0">--Select Gender--</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="grouped">
          <div className="form-group">
            <label for="password">Password:</label>
            <input type="password" id="password" placeholder="**************" />
          </div>

          <div className="form-group">
            <label for="confirmPassword">Confirm Password:</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="**************"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-800 text-white cursor-pointer py-2 mt-4"
        >
          Create Account
        </button>
        <p className="text-center mt-4">
          Already have an account?
          <a href="login.html" class="text-red-800">Login.</a>
        </p>
      </form>
    </main>

    <footer
      className="bg-blue-950 fixed bottom-0 text-center w-full py-1.5 text-white"
    >
      <div>
        <p>© 2025 Charity Minds. All rights reserved Arylide.</p>
      </div>
    </footer></>
  )
}

export default App
