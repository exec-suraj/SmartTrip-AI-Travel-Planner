import "./Register.css";

function Register() {
  return (
    <div className="register-container">
      <form className="register-form">
        <h1>Create Account</h1>
        <p>Join SmartTrip and start planning your journeys!</p>

        <label>Full Name</label>
        <input type="text" placeholder="Enter your full name" />

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" />

        <label>Password</label>
        <input type="password" placeholder="Create a password" />

        <label>Confirm Password</label>
        <input type="password" placeholder="Confirm your password" />

        <button type="submit">Create Account</button>

        <p className="login-link">
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}

export default Register;