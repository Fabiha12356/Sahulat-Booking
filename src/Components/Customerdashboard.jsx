import React, { useEffect, useState } from 'react'
import "./Customerdashboard.css"

import { supabase } from '../SupabaseClient';


const Customerdashboard = () => {
let [approvserv , setApproveServ] = useState([])

useEffect(()=>{
  async function getApproveServ(params) {
   try{
       const { data, error } = await supabase
  .from("provider_services")
  .select("*")
  .eq("status", "approved");
console.log(data)
  setApproveServ(data)
  if(error){
  console.log(error)
}
   }catch(error){
    console.log(error)
   }
  }
  getApproveServ()
},[])

  return (
    <div className="customer-dashboard min-h-screen bg-[#f0fdf8] flex">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-5 hidden md:flex flex-col">

        <h2 className="text-2xl font-extrabold text-[#142d4e] mb-10">
          <i className="fa-solid fa-house-chimney text-[#0f766e] mr-2"></i>
          Sahulat<span className="text-[#0f766e]">.</span>
        </h2>

        <p className="text-xs font-bold text-slate-400 uppercase mb-4">
          Menu
        </p>

        <nav className="flex flex-col gap-2">
          <a href="#" className="customer-nav active">
            <i className="fa-solid fa-house w-5"></i>
            Dashboard
          </a>

          <a href="#" className="customer-nav">
            <i className="fa-solid fa-magnifying-glass w-5"></i>
            Find Services
          </a>

          <a href="#" className="customer-nav">
            <i className="fa-solid fa-calendar-check w-5"></i>
            My Bookings
          </a>

          <a href="#" className="customer-nav">
            <i className="fa-solid fa-heart w-5"></i>
            Favorites
          </a>

          <a href="#" className="customer-nav">
            <i className="fa-solid fa-user w-5"></i>
            My Profile
          </a>
        </nav>

        <div className="mt-auto">
          <button className="customer-nav w-full">
            <i className="fa-solid fa-right-from-bracket w-5"></i>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">

          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#142d4e]">
              Welcome Back!
            </h1>
            <p className="text-slate-500 mt-2">
              Find trusted professionals for your everyday needs.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="w-11 h-11 bg-white rounded-xl shadow-sm text-[#142d4e] hover:text-[#0f766e]">
              <i className="fa-regular fa-bell text-lg"></i>
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#0f766e] text-white flex items-center justify-center font-bold">
                F
              </div>

              <div>
                <h4 className="font-bold text-[#142d4e]">Customer</h4>
                <p className="text-xs text-slate-500">My Account</p>
              </div>
            </div>
          </div>

        </header>

        {/* Search Banner */}
        <section className="bg-gradient-to-r from-[#142d4e] to-[#0f766e] rounded-2xl p-6 md:p-9 text-white mb-9 shadow-lg">

          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            What service do you need?
          </h2>

          <p className="text-slate-200 mb-6">
            Find the right professional near you.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Search services..."
              className="flex-1 bg-white text-slate-700 px-4 py-3 rounded-lg outline-none"
            />

            <button className="bg-white text-[#0f766e] font-bold px-7 py-3 rounded-lg hover:bg-emerald-50 transition">
              Search <i className="fa-solid fa-arrow-right ml-2"></i>
            </button>
          </div>

        </section>

        {/* Services */}
        <section className="mb-10">

          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-xl font-bold text-[#142d4e]">
                Popular Services
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Explore services for your home.
              </p>
            </div>

            <button className="text-sm font-bold text-[#0f766e]">
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">

            <div className="service-card">
              <i className="fa-solid fa-bolt"></i>
              <h3>Electrician</h3>
            </div>

            <div className="service-card">
              <i className="fa-solid fa-wrench"></i>
              <h3>Plumber</h3>
            </div>

            <div className="service-card">
              <i className="fa-solid fa-broom"></i>
              <h3>Cleaning</h3>
            </div>

            <div className="service-card">
              <i className="fa-solid fa-snowflake"></i>
              <h3>AC Repair</h3>
            </div>

          </div>
        </section>

        {/* Recent Bookings */}
        <section>

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-[#142d4e]">
              Recent Bookings
            </h2>

            <button className="text-sm font-bold text-[#0f766e]">
              View All
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">

            <div className="flex flex-wrap justify-between items-center gap-4">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f766e] flex items-center justify-center text-xl">
                  <i className="fa-solid fa-bolt"></i>
                </div>

                <div>
                  <h3 className="font-bold text-[#142d4e]">
                    Electrician
                  </h3>
                  <p className="text-sm text-slate-500">
                    SH-2026-0001
                  </p>
                </div>
              </div>

              <span className="booking-status">Pending</span>

            </div>

            <div className="border-t border-slate-100 mt-5 pt-4 flex flex-wrap gap-4 justify-between text-sm text-slate-500">
              <span>
                <i className="fa-regular fa-calendar mr-2"></i>
                08 Dec 2026
              </span>

              <span>
                <i className="fa-regular fa-clock mr-2"></i>
                Awaiting Confirmation
              </span>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
};




export default Customerdashboard