import React from 'react'
import "./Login.css"
import { supabase } from './Context/Config/SupabaseClient'
import { useState } from 'react'

const Login = () => {
 const [accountType, setAccountType] = useState("");

    const loginForm = async(e)=>{
    e.preventDefault();
    console.log("okkk")
   let userData = new FormData(e.target)
   let userInfo = Object.fromEntries(userData)
   console.log(userInfo)
   e.target.reset()

  if (Object.values(userInfo).some(fields => !fields.trim())){
    return;
   }

  if (accountType === "provider") {
    navigate("/provider-dashboard");
  } 
  else if (accountType === "customer") {
    navigate("/customer-dashboard");
  }

   const { data, error } = await supabase.auth.signInWithPassword({
  "email": userInfo.email,
  "password": userInfo.password,
})


if(data){
     Swal.fire({
  title: "SignUp!",
  icon: "success",
  draggable: true
});
}else{
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Try Again",
         });
}

}

  return (
    <div className="signup-container">
      <div className="signup-card">

        <div className="signup-header">
          <h1>Create Account</h1>
          <p>Join Sahulat and book services easily.</p>
        </div>

        <form onSubmit={loginForm}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              name='name'
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
               name='email'
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create your password"
               name='password'
            />
          </div>

          <div className="form-group">
            <label>Account Type</label>
            <select defaultValue=""
             name="accountType"
         onChange={(e) => setAccountType(e.target.value)}>
              <option value="" disabled>Select account type</option>
              <option value="customer">Customer</option>
              <option value="provider">Service Provider</option>
            </select>
          </div>

          <button type="submit" className="signup-btn">
            Create Account
          </button>

        </form>

        <p className="login-link">
          Already have an account?
          <a href="/login"> Login</a>
        </p>

      </div>
    </div>
  )
}

export default Login