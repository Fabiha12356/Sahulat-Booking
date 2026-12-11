import React from 'react'

import "./Header.css"
import { Link,Route,Routes,useNavigate } from "react-router-dom";
import Hero from './Hero';
import { supabase } from '../SupabaseClient';
import Providerdashboard from './Providerdashboard';
import Customerdashboard from './Customerdashboard';
import AddService from './AddService';
import Admindashboard from './Pages/Admindashboard';
import Booking from './Booking';
import ProviderJobs from './ProviderJobs';


const Header = () => {
  const nav = useNavigate()

const signOut = async()=>{
    console.log("signOut!")
    const { error } = await supabase.auth.signOut()
    if(error){
      console.log(error)
    }else{
             Swal.fire({
  title: "SignOut!",
  icon: "success",
  draggable: true
});
nav("/")
    }
}


  return (

   <>
    <header className="sahulat-header bg-white w-full">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="logo-icon flex items-center justify-center rounded-xl">
            <i className="fa-solid fa-house-chimney text-white text-xl"></i>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Sahulat<span className="text-teal-500">.</span>
            </h1>
            <p className="text-xs text-slate-500 tracking-wider">
              SERVICES MADE EASY
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-9">
          <Link to="/" className="nav-link active-link">Home</Link>
          <a href="#services" className="nav-link">Services</a>
          <a href="#about" className="nav-link">About Us</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <Link to="/login" className="login-btn hidden sm:block">
            Login
          </Link>

          <button onClick={signOut} className="signup-btn flex items-center gap-2">
            SignOut
            <i className="fa-solid fa-arrow-right text-sm"></i>
          </button>
        </div>

      </nav>
    </header>

<Routes>
  <Route path='/' element={<Hero condition={false}/>}/>
  <Route path='/login' element={<Hero condition={true}/>}/>
  <Route path='/providerdashboard' element={<Providerdashboard/>}/>
  <Route path='/customerdashboard' element={<Customerdashboard/>}/>
  <Route path='/AddService' element={<AddService/>}/>
  <Route path='/admindashboard' element={<Admindashboard/>}/>
  <Route path='/booking' element={<Booking/>}/>
  <Route path='/myjobs' element={<ProviderJobs/>}/>
</Routes>


   </>
 

  )
}

export default Header