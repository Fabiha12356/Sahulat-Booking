import React from 'react'

import { Route,Routes,useNavigate,Link } from 'react-router-dom'
import "./Navbaar.css"
import Login from './Login'
import AddServices from './AddServices'
import CreateAccount from './CreateAccount.jsx'
import Hero from './Hero'
import ProviderDashboard from './ProviderDashboard.jsx'
import Customerdashboard from './Customerdashboard'



const Navbaar = () => {
    const nav = useNavigate()

 const login = ()=>{
    nav("/login")
  }

  const Signup = ()=>{
    nav("/signup")
  }


  return (
    <>
     <nav className="navbar">
      <h2 className="logo">Sahulat</h2>

       <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/bookmarks">About</Link></li>
        <li><Link to="/favorites">Services</Link></li>
      </ul>
      <div className="nav-buttons">
        <button className="login-btn" onClick={login}>Login</button>
        <button className="signup-btn" onClick={Signup}>Signup</button>
      </div>
    </nav>

 <Routes>
 <Route path='' element={<Hero/>}/>
 <Route path='/login' element={<Login/>}/>
 <Route path='/signup' element={<CreateAccount/>}/>
 <Route path='/Addserves' element={<AddServices/>}/>
 <Route path='/bookmarks' element={<AddServices/>}/>
 <Route path='/favorites' element={<AddServices/>}/>
 <Route path='//customer-dashboard' element={<Customerdashboard/>}/>
 <Route path='//provider-dashboard' element={<ProviderDashboard/>}/>

 </Routes>
 </>

  )
}

export default Navbaar