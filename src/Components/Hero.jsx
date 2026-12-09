import React from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import { supabase } from '../SupabaseClient'
import "./Hero.css"

const Hero = ({condition}) => {
    const nav = useNavigate()

    const signForm = async(e)=>{
      try{
          e.preventDefault()
        console.log("signupform");
         let userData = new FormData(e.target)
   let userInfo = Object.fromEntries(userData)
   console.log(userInfo)
     e.target.reset()

// Empty Inputs :_
    if (Object.values(userInfo).some(fields => !fields.trim())) {
        alert("Please fill all fields!");
        return;
    }


    
const { data:Authdata, error:AuthError } = await supabase.auth.signUp({
  "email": userInfo.email,
  "password": userInfo.password,
})
console.log(Authdata);
console.log(AuthError);
if(AuthError){
    console.log("error");
    return;
}else{
    console.log("auth done");
}
console.log("authdata" ,Authdata.user.id)
let usersId = Authdata.user.id;



    // Insert;-
     const { error } = await supabase
  .from('Users-data')
  .insert(
    {
        "name" : userInfo.username,
        "AccountType" : userInfo.accounttype,
        "user_id" : usersId
    }
  )
if(error){
    console.log(error);
         Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Try Again",
         });
         return;
}else{
        Swal.fire({
  title: "SignUp!",
  icon: "success",
  draggable: true
});
if(userInfo.accounttype === "customer"){
console.log("customer")
nav('/customerdashboard')
}else{
console.log("provider")
nav("/providerdashboard",{
    state : {condition : true}
})
}
}

      }catch(error){
        console.log(error)
      }

}

const loginForm = async(e)=>{
try{
    e.preventDefault();
    console.log("okkk")
   let userData = new FormData(e.target)
   let userInfo = Object.fromEntries(userData)
   console.log(userInfo)
   e.target.reset()

  if (Object.values(userInfo).some(fields => !fields.trim())){
    return;
   }

//Login;-
   const { data, error } = await supabase.auth.signInWithPassword({
  "email": userInfo.email,
  "password": userInfo.password,
})

//GetUser:-
const{data : {user}} = await supabase.auth.getUser()
console.log("user.id" , user.id)

if(data){
     Swal.fire({
  title: "SignUp!",
  icon: "success",
  draggable: true
});
console.log(data)
console.log(data.user)
}else{
    console.log(error)
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Try Again",
         });
         console.log(error)
         return;
}


//FetchProfile:-
const { data: profile, error: profileError } = await supabase
  .from("Users-data")
  .select("*")
  .eq("user_id", user.id)
  .single();

if (profileError) {
  console.log(profileError);
  return;
}
else{
  console.log("User Profile:", profile);
}



if (profile.AccountType === "customer") {
  console.log("Customer Account");
  nav('/customerdashboard')
}
else if (profile.AccountType === "admin") {
  nav("/admindashboard")
}
else if (profile.AccountType === "provider") {
  console.log("Provider Account");
  nav("/providerdashboard")
}
}catch(error){
    console.log(error)
}
      
    }


 
  return (
    
   (condition) ? <>
    <section className="hero-section min-h-screen px-5 py-14">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* LEFT SIDE - SIGNUP FORM */}

       
        <div className="hero-content">

          <span className="hero-badge">
            <i className="fa-solid fa-sparkles mr-2"></i>
            WELCOME TO SAHULAT
          </span>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-tight mt-7">
            Find The Right Help,
            <span className="block text-teal-600 mt-2">
              Right When You Need It.
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-8 mt-6 max-w-xl">
            From home repairs to everyday services, Sahulat makes
            finding reliable professionals simple. Connect with
            trusted service providers and book your services
            without the hassle.
          </p>


          {/* Features */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">

            <div className="hero-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-shield-halved"></i>
              </div>

              <div>
                <h3>Trusted Professionals</h3>
                <p>Find reliable service providers.</p>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-calendar-check"></i>
              </div>

              <div>
                <h3>Easy Booking</h3>
                <p>Book your services with ease.</p>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-clock"></i>
              </div>

              <div>
                <h3>Save Your Time</h3>
                <p>Convenient service scheduling.</p>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-headset"></i>
              </div>

              <div>
                <h3>Customer Support</h3>
                <p>We are here to help you.</p>
              </div>
            </div>

          </div>


          {/* Bottom Text */}

          <div className="hero-bottom mt-9 flex items-center gap-3">
            <i className="fa-solid fa-circle-check text-teal-600 text-xl"></i>

            <p className="text-sm text-slate-600 font-semibold">
              Your everyday services, all in one place.
            </p>
          </div>

        </div>


        {/* RIGHT SIDE - WEBSITE INTRODUCTION */}

         <div className="signup-container bg-white rounded-2xl p-7 sm:p-10 w-full max-w-lg mx-auto">

          <div className="text-center mb-8">
            <div className="form-logo mx-auto mb-4">
              <i className="fa-solid fa-user-plus"></i>
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900">
              Create Your Account
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Join Sahulat and make your life easier.
            </p>
          </div>

          <form className="space-y-5" onSubmit={loginForm}>


            {/* Email */}
            <div>
              <label className="form-label">Email Address</label>

              <div className="form-input-box">
                <i className="fa-regular fa-envelope"></i>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full outline-none"
                  name='email'
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="form-label">Password</label>

              <div className="form-input-box">
                <i className="fa-solid fa-lock"></i>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full outline-none"
                  name='password'
                />
              </div>
            </div>

        

            {/* Button */}
            <button
              type="submit"
              className="signup-submit w-full flex items-center justify-center gap-3" >
                Login!
            </button>

          </form>

          <div className="text-center mt-7">
            <p className="text-sm text-slate-500">
              Already have an account?
              <Link
                to="/login"
                className="text-teal-600 font-bold ml-1 hover:underline"
              >
                Login
              </Link>
            </p>
          </div>

        </div>

      </div>
    </section>
   </>:<>
    <section className="hero-section min-h-screen px-5 py-14">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* LEFT SIDE - SIGNUP FORM */}

       
        <div className="hero-content">

          <span className="hero-badge">
            <i className="fa-solid fa-sparkles mr-2"></i>
            WELCOME TO SAHULAT
          </span>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-tight mt-7">
            Find The Right Help,
            <span className="block text-teal-600 mt-2">
              Right When You Need It.
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-8 mt-6 max-w-xl">
            From home repairs to everyday services, Sahulat makes
            finding reliable professionals simple. Connect with
            trusted service providers and book your services
            without the hassle.
          </p>


          {/* Features */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">

            <div className="hero-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-shield-halved"></i>
              </div>

              <div>
                <h3>Trusted Professionals</h3>
                <p>Find reliable service providers.</p>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-calendar-check"></i>
              </div>

              <div>
                <h3>Easy Booking</h3>
                <p>Book your services with ease.</p>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-clock"></i>
              </div>

              <div>
                <h3>Save Your Time</h3>
                <p>Convenient service scheduling.</p>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-headset"></i>
              </div>

              <div>
                <h3>Customer Support</h3>
                <p>We are here to help you.</p>
              </div>
            </div>

          </div>


          {/* Bottom Text */}

          <div className="hero-bottom mt-9 flex items-center gap-3">
            <i className="fa-solid fa-circle-check text-teal-600 text-xl"></i>

            <p className="text-sm text-slate-600 font-semibold">
              Your everyday services, all in one place.
            </p>
          </div>

        </div>


        {/* RIGHT SIDE - WEBSITE INTRODUCTION */}

         <div className="signup-container bg-white rounded-2xl p-7 sm:p-10 w-full max-w-lg mx-auto">

          <div className="text-center mb-8">
            <div className="form-logo mx-auto mb-4">
              <i className="fa-solid fa-user-plus"></i>
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900">
              Create Your Account
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Join Sahulat and make your life easier.
            </p>
          </div>

          <form className="space-y-5" onSubmit={signForm}>

            {/* Username */}
            <div>
              <label className="form-label">Username</label>

              <div className="form-input-box">
                <i className="fa-regular fa-user"></i>
                <input
                  type="text"
                  placeholder="Enter your username"
                  className="w-full outline-none"
                  name='username'
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="form-label">Email Address</label>

              <div className="form-input-box">
                <i className="fa-regular fa-envelope"></i>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full outline-none"
                  name='email'
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="form-label">Password</label>

              <div className="form-input-box">
                <i className="fa-solid fa-lock"></i>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full outline-none"
                  name='password'
                />
              </div>
            </div>

            {/* Account Type */}
            <div>
              <label className="form-label">Account Type</label>

              <div className="form-input-box">
                <i className="fa-solid fa-users"></i>

                <select className="w-full outline-none bg-transparent" name='accounttype'>
                  <option value="">Select your account type</option>
                  <option value="customer">Customer</option>
                  <option value="provider">Service Provider</option>
                </select>
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="signup-submit w-full flex items-center justify-center gap-3" >
                Create Account!
            </button>

          </form>

          <div className="text-center mt-7">
            <p className="text-sm text-slate-500">
              Already have an account?
              <Link
                to="/login"
                className="text-teal-600 font-bold ml-1 hover:underline"
              >
                Login
              </Link>
            </p>
          </div>

        </div>

      </div>
    </section>
   </>

  )
}

export default Hero