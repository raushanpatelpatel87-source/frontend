//signup function
 const signup = async () => {
   await
    fetch("http://localhost:5000/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });
  alert("signup successful");
  };
  export default signup;