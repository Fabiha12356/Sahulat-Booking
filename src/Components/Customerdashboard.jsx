import React, { useEffect, useState } from 'react'
import "./Customerdashboard.css"

import { supabase } from '../SupabaseClient';
import { useNavigate } from 'react-router-dom';


const Customerdashboard = () => {
  const nav = useNavigate()
let [approvserv , setApproveServ] = useState([])


useEffect(() => {

  async function getApproveServ() {
    try {

      // 1. Fetch approved services
      const { data, error } = await supabase
        .from("provider_services")
        .select("*")
        .eq("status", "approved");

      if (error) {
        console.log(error);
        return;
      }

      // 2. Get provider IDs
      const userIds = [...new Set(data.map((item) => item["users-id"]))];

      // 3. Fetch provider names
      const { data: users, error: userError } = await supabase
        .from("Users-data")
        .select("name, user_id")
        .in("user_id", userIds);

      if (userError) {
        console.log(userError);
        return;
      }

      // 4. Match service with provider name
      const finalData = data.map((item) => {
        const provider = users.find(
          (user) => user.user_id === item["users-id"]
        );

        return {
          ...item,
          providerName: provider?.name || "Unknown Provider"
        };
      });

      console.log(finalData);
      // setApproveServ(finalData);
      setApproveServ(finalData)

    } catch (error) {
      console.log(error);
    }
  }

  getApproveServ();

}, []);

const bookingForm =(item)=>{
  console.log("okk")
    console.log("Selected service:", item);
  console.log("Service ID:", item.id);
  console.log(item["users-id"])

   nav("/booking",
    {

    state: {
      wholedta : item,
      service_id: item.id,
      provider_id: item["users-id"]
    }
  }
   )
}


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
                C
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
        
{/* Services */}
<section className="mb-10">

  <div className="flex justify-between items-center mb-5">
    <div>
      <h2 className="text-xl font-bold text-[#142d4e]">
        Available Services
      </h2>
      <p className="text-sm text-slate-500 mt-1">
        Explore services from trusted professionals.
      </p>
    </div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

    {approvserv.map((item) => (

      <div
        key={item.id}
        className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
      >

        {/* Top */}
        <div className="flex justify-between items-center mb-5">

          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f766e] flex items-center justify-center text-xl">
            <i className="fa-solid fa-briefcase"></i>
          </div>

          <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-3 py-2 rounded-full">
            <i className="fa-solid fa-check-circle mr-1"></i>
            Approved
          </span>

        </div>

        {/* Category */}
        <h3 className="text-xl font-extrabold text-[#142d4e]">
          {item.category}
        </h3>

        {/* Provider Name */}
        <div className="flex items-center gap-2 mt-3 text-sm text-slate-500">

          <i className="fa-solid fa-user text-[#0f766e]"></i>

          <span>
            By <strong className="text-[#142d4e]">
              {item.providerName}
            </strong>
          </span>

        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 mt-4 min-h-12">
          {item.description}
        </p>

        {/* Price */}
        <div className="border-t border-slate-100 mt-5 pt-4">

          <p className="text-xs font-bold text-slate-400">
            PRICE RANGE
          </p>

          <h4 className="text-lg font-extrabold text-[#0f766e] mt-1">
            Rs. {item["min-prise"]} - {item["max-prise"]}
          </h4>

        </div>

        {/* Book Button */}
        <button onClick={()=> bookingForm(item)}
          className="w-full mt-5 bg-[#142d4e] text-white py-3 rounded-xl font-bold hover:bg-[#0f766e] transition"
        >
          Book Now
          <i className="fa-solid fa-arrow-right ml-2"></i>
        </button>

      </div>

    ))}

  </div>

  {approvserv.length === 0 && (
    <p className="text-center text-slate-500 py-10">
      No approved services available yet.
    </p>
  )}

</section>


       

      </main>
    </div>
  );
};




export default Customerdashboard