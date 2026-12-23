import './Login.css'

function Login() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back!</h1>
        <p>Login to continue your SmartTrip journey.</p>

        <form>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="auth-switch">
          Don't have an account?{' '}
          <a href="/register">Create Account</a>
        </p>
      </div>
    </div>
  )
}

export default Login