import React from 'react'
import "./Providerdashboard.css"
import { useNavigate , useLocation, Link} from 'react-router-dom';
import { useState,useEffect } from 'react';
import { supabase } from '../SupabaseClient';

const Providerdashboard = () => {
    const nav = useNavigate()
const location = useLocation()
let [service,setService] = useState([])
const {condition} = location.state || {}
    const AddService = ()=>{
        console.log("okk!")
        nav('/AddService')
    }


  

    useEffect(()=>{


        async function getProviderServices(params) {
            const { data: { user }, error } = await supabase.auth.getUser();
   console.log(error)
console.log(user.id)
        const { data, error:geterror } = await supabase
  .from("provider_services")
  .select("*")
  .eq("users-id", user.id);
console.log(data)
  setService(data)

   if(geterror){
        console.log(geterror)
    }else{
        console.log(data)
    }
        }
         // First time services fetch
  getProviderServices();

  // Realtime subscription
  const channel = supabase
    .channel("provider-services-changes")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "provider_services"
      },
      () => {
        getProviderServices();
      }
    )
    .subscribe();

  // Cleanup
  return () => {
    supabase.removeChannel(channel);
  };
 
    },[])
   


 
  return (
    (condition)? <>
    <div className="provider-dashboard min-h-screen bg-[#f0fdf8] flex">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-5 hidden md:flex flex-col">

        <h2 className="text-2xl font-extrabold text-[#142d4e] mb-10">
          <i className="fa-solid fa-house-chimney text-[#0f766e] mr-2"></i>
          Sahulat<span className="text-[#0f766e]">.</span>
        </h2>

        <p className="text-xs font-bold text-slate-400 uppercase mb-4">
          Provider Menu
        </p>

        <nav className="flex flex-col gap-2">

          <a href="#" className="provider-nav active">
            <i className="fa-solid fa-house w-5"></i>
            Dashboard
          </a>

          <Link to="/myjobs" className="provider-nav">
            <i className="fa-solid fa-briefcase w-5"></i>
            My Jobs
          </Link>

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-list-check w-5"></i>
            My Services
          </a>

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-calendar-days w-5"></i>
            Schedule
          </a>

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-user w-5"></i>
            My Profile
          </a>

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-star w-5"></i>
            Reviews
          </a>

        </nav>

        <div className="mt-auto">
          <button className="provider-nav w-full">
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
              Provider Dashboard
            </h1>
            <p className="text-slate-500 mt-2">
              Manage your services and customer bookings.
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="w-11 h-11 bg-white rounded-xl shadow-sm text-[#142d4e] hover:text-[#0f766e]">
              <i className="fa-regular fa-bell text-lg"></i>
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#0f766e] text-white flex items-center justify-center font-bold">
                P
              </div>

              <div>
                <h4 className="font-bold text-[#142d4e]">Provider</h4>
                <p className="text-xs text-slate-500">Service Account</p>
              </div>
            </div>

          </div>
        </header>

        {/* Approval Status */}
        <section className="bg-white border border-emerald-100 rounded-2xl p-5 mb-8 flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-xl">
              <i className="fa-solid fa-hourglass-half"></i>
            </div>

            <div>
              <h3 className="font-bold text-[#142d4e]">
                Account Approval
              </h3>
              <p className="text-sm text-slate-500">
                Your provider account is waiting for admin approval.
              </p>
            </div>
          </div>

          <span className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-xs font-bold">
            Pending Approval
          </span>

        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-9">

          <div className="provider-stat">
            <div className="stat-icon bg-emerald-50 text-[#0f766e]">
              <i className="fa-solid fa-briefcase"></i>
            </div>
            <p>Total Jobs</p>
            <h2>24</h2>
          </div>

          <div className="provider-stat">
            <div className="stat-icon bg-blue-50 text-blue-600">
              <i className="fa-solid fa-clock"></i>
            </div>
            <p>Pending Jobs</p>
            <h2>05</h2>
          </div>

          <div className="provider-stat">
            <div className="stat-icon bg-amber-50 text-amber-600">
              <i className="fa-solid fa-spinner"></i>
            </div>
            <p>In Progress</p>
            <h2>03</h2>
          </div>

          <div className="provider-stat">
            <div className="stat-icon bg-purple-50 text-purple-600">
              <i className="fa-solid fa-check-circle"></i>
            </div>
            <p>Completed Jobs</p>
            <h2>16</h2>
          </div>

        </section>

        {/* My Service */}
        <section className="mb-9">

          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-xl font-bold text-[#142d4e]">
                My Service
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Your listed professional service.
              </p>
            </div>

            <button onClick={AddService} className="bg-[#142d4e] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#0f766e] transition">
              <i className="fa-solid fa-plus mr-2"></i>
             + Add Service
            </button>
          </div>

        </section>

      </main>

    </div>
    </>:<>
    <div className="provider-dashboard min-h-screen bg-[#f0fdf8] flex">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-5 hidden md:flex flex-col">

        <h2 className="text-2xl font-extrabold text-[#142d4e] mb-10">
          <i className="fa-solid fa-house-chimney text-[#0f766e] mr-2"></i>
          Sahulat<span className="text-[#0f766e]">.</span>
        </h2>

        <p className="text-xs font-bold text-slate-400 uppercase mb-4">
          Provider Menu
        </p>

        <nav className="flex flex-col gap-2">

          <a href="#" className="provider-nav active">
            <i className="fa-solid fa-house w-5"></i>
            Dashboard
          </a>

          <Link to="/myjobs" className="provider-nav">
            <i className="fa-solid fa-briefcase w-5"></i>
            My Jobs
          </Link>

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-list-check w-5"></i>
            My Services
          </a>

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-calendar-days w-5"></i>
            Schedule
          </a>

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-user w-5"></i>
            My Profile
          </a>

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-star w-5"></i>
            Reviews
          </a>

        </nav>

        <div className="mt-auto">
          <button className="provider-nav w-full">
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
              Provider Dashboard
            </h1>
            <p className="text-slate-500 mt-2">
              Manage your services and customer bookings.
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="w-11 h-11 bg-white rounded-xl shadow-sm text-[#142d4e] hover:text-[#0f766e]">
              <i className="fa-regular fa-bell text-lg"></i>
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#0f766e] text-white flex items-center justify-center font-bold">
                P
              </div>

              <div>
                <h4 className="font-bold text-[#142d4e]">Provider</h4>
                <p className="text-xs text-slate-500">Service Account</p>
              </div>
            </div>

          </div>
        </header>

        {/* Approval Status */}
        <section className="bg-white border border-emerald-100 rounded-2xl p-5 mb-8 flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-xl">
              <i className="fa-solid fa-hourglass-half"></i>
            </div>

            <div>
              <h3 className="font-bold text-[#142d4e]">
              Service Approval
              </h3>
              <p className="text-sm text-slate-500">
             Your submitted services are reviewed by the admin.
              </p>
            </div>
          </div>

          <span className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-xs font-bold">
            Check Individual Status
          </span>

        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-9">

          <div className="provider-stat">
            <div className="stat-icon bg-emerald-50 text-[#0f766e]">
              <i className="fa-solid fa-briefcase"></i>
            </div>
            <p>Total Jobs</p>
            <h2>24</h2>
          </div>

          <div className="provider-stat">
            <div className="stat-icon bg-blue-50 text-blue-600">
              <i className="fa-solid fa-clock"></i>
            </div>
            <p>Pending Jobs</p>
            <h2>05</h2>
          </div>

          <div className="provider-stat">
            <div className="stat-icon bg-amber-50 text-amber-600">
              <i className="fa-solid fa-spinner"></i>
            </div>
            <p>In Progress</p>
            <h2>03</h2>
          </div>

          <div className="provider-stat">
            <div className="stat-icon bg-purple-50 text-purple-600">
              <i className="fa-solid fa-check-circle"></i>
            </div>
            <p>Completed Jobs</p>
            <h2>16</h2>
          </div>

        </section>

        {/* My Service */}
        <section className="mb-9">

          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-xl font-bold text-[#142d4e]">
                My Service
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Your listed professional service.
              </p>
            </div>

            <button onClick={AddService} className="bg-[#142d4e] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#0f766e] transition">
              <i className="fa-solid fa-plus mr-2"></i>
              Add Service
            </button>
          </div>

          {/* Services Cards */}
{/* Services Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

  {/* {service.map((item) => (
    <div
      key={item.id}
      className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
    >

      <div className="flex items-center justify-between mb-5">

        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f766e] flex items-center justify-center text-xl">
          <i className="fa-solid fa-briefcase"></i>
        </div>

        <span className="text-xs font-bold bg-emerald-50 text-[#0f766e] px-3 py-2 rounded-full">
          My Service
        </span>

      </div>

      <h3 className="text-lg font-extrabold text-[#142d4e]">
        {item.category}
      </h3>

      <div className="border-t border-slate-100 mt-5 pt-4">
        <p className="text-xs text-slate-400 font-semibold">
          STARTING FROM
        </p>

        <h4 className="text-lg font-extrabold text-[#0f766e] mt-1">
          Rs. {item["min-prise"]}
        </h4>

        <p>{item.description}</p>
      </div>

    </div>
  ))} */}

{service.map((item) => {
  const status = (item.status || "pending").toLowerCase();

  return (
    <div
      key={item.id}
      className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
    >
      {/* Top section */}
      <div className="flex items-center justify-between mb-5">
        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f766e] flex items-center justify-center text-xl">
          <i className="fa-solid fa-briefcase"></i>
        </div>

        <span
          className={`text-xs font-bold px-3 py-2 rounded-full ${
            status === "approved"
              ? "bg-emerald-100 text-emerald-700"
              : status === "rejected"
              ? "bg-red-100 text-red-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>

      {/* Service details */}
      <h3 className="text-xl font-extrabold text-[#142d4e]">
        {item.category}
      </h3>

      <p className="text-sm text-slate-500 mt-2 min-h-12">
        {item.description}
      </p>

      <div className="border-t border-slate-100 mt-5 pt-4">
        <p className="text-xs text-slate-400 font-semibold">
          PRICE RANGE
        </p>

        <h4 className="text-lg font-extrabold text-[#0f766e] mt-1">
          Rs. {item["min-prise"]} - Rs. {item["max-prise"]}
        </h4>
      </div>

      {/* Status message */}
      <div className="mt-5 p-3 rounded-xl bg-slate-50 text-sm text-slate-600">
        {status === "approved"
          ? "Your service is approved and ready for customers."
          : status === "rejected"
          ? "Your service was rejected by the admin."
          : "Your service is waiting for admin review."}
      </div>
    </div>
  );
})}


</div>

        </section>


      </main>
    </div>
    </>
  );
};




export default Providerdashboard