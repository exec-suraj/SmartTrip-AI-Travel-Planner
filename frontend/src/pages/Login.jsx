import './Login.css'

function Login() {
  return (
    <div className="login-page">
      <div className="login-card">

        <h1>🌍 SmartTrip</h1>
        <p className="login-subtitle">Welcome back, traveller!</p>

        <form>
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="register-link">
          Don't have an account? <a href="#">Create Account</a>
        </p>

      </div>
    </div>
  )
}

export default Login