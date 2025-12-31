
const Login = () => {
  const handleLogin = () => {
    // just redirect to Google login directly



    
    window.location.href = "http://localhost:3000/auth/google";
  };

  return <button onClick={handleLogin}>Login with Google</button>;
};

export default Login;
