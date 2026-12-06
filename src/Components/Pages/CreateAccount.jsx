import React from 'react'
import "./CreateAccount.css"
import { supabase } from './Context/Config/SupabaseClient';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const CreateAccount = () => {
  const navigate = useNavigate()

   const [accountType, setAccountType] = useState("");


const signupForm = async (e)=>{
    e.preventDefault();
    console.log("okkk")
   let userData = new FormData(e.target)
   let userInfo = Object.fromEntries(userData)
   console.log(userInfo)
   e.target.reset()

// Empty Inputs :_
    if (Object.values(userInfo).some(fields => !fields.trim())) {
        alert("Please fill all fields!");
        return;
    }

    // Insert:-
   const { error } = await supabase
  .from('Users-data')
  .insert(
    {
        "name" : userInfo.name,
    }
  )
console.log(error);

// Auth:-
const { data, error:AuthError } = await supabase.auth.signUp({
  "email": userInfo.email,
  "password": userInfo.password,
})
console.log(data)
console.log(AuthError)

if(data){
     Swal.fire({
  title: "SignUp!",
  icon: "success",
  draggable: true
});
  if (accountType === "provider") {
    navigate("/provider-dashboard");
  } 
  else if (accountType === "customer") {
    navigate("/customer-dashboard");
  }
console.log(data.user.id);
navigate("/bookmarks",
  {
    state : {condition : true}
  }
);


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

        <form onSubmit={signupForm}>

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
            <select defaultValue="" name="accountType"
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
  

  );
};


export default CreateAccount