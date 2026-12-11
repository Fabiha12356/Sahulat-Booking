import React, { useEffect, useState } from 'react'
import { supabase } from '../SupabaseClient'
import "./ProviderJobs.css"

const ProviderJobs = () => {
let [customerbooking , setCustomerBooking] = useState([])
useEffect(()=>{
    async function getCutomerBooking(params) {
        try{

  const { data: { user }, error } = await supabase.auth.getUser();
   console.log(error)
   console.log(user)

const { data, error:getError } = await supabase
  .from("Booking")
  .select("*")
  .eq("provider_id", user.id);

if(data){
    console.log(data)
    setCustomerBooking(data)
}else{
    console.log(getError)
}
        }catch(error){
            console.log(error)
        }
    }
    getCutomerBooking()
},[])


 
  const updateBookingStatus = async (id, status) => {
  const { error } = await supabase
    .from("Booking")
    .update({ status: status })
    .eq("id", id);

  if (error) {
    console.log(error);
    return;
  }

  setCustomerBooking(prev =>
    prev.map(item =>
      item.id === id ? { ...item, status } : item
    )
  );
};



  return (
  

  
    <div className="min-h-screen bg-[#f0fdf8] p-5 md:p-8 myjobs-page">

      {/* Heading */}
      <div className="mb-8">
        <p className="text-sm font-medium text-teal-700">
          Dashboard / My Jobs
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#142d4e]">
          My Jobs
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your customer bookings and service requests.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="job-stat-card">
          <div>
            <p>Total Bookings</p>
            <h2>{customerbooking.length}</h2>
          </div>
          <div className="stat-icon bg-blue-100 text-blue-700">
            <i className="fa-solid fa-briefcase"></i>
          </div>
        </div>
{/* 
        <div className="job-stat-card">
          <div>
            <p>Pending Requests</p>
            <h2 className="text-amber-500"></h2>
          </div>
          <div className="stat-icon bg-amber-100 text-amber-600">
            <i className="fa-solid fa-clock"></i>
          </div>
        </div>

        <div className="job-stat-card">
          <div>
            <p>Approved Jobs</p>
            <h2 className="text-teal-700">{approved}</h2>
          </div>
          <div className="stat-icon bg-teal-100 text-teal-700">
            <i className="fa-solid fa-circle-check"></i>
          </div>
        </div> */}

      </div>

      {/* Section Heading */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#142d4e]">
            Customer Requests
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review and manage your incoming jobs.
          </p>
        </div>

        <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
          {customerbooking.length} Requests
        </span>
      </div>

      {/* Booking Cards */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {customerbooking.map((item) => (

          <div key={item.id} className="job-card">

            {/* Card Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#f8fffc] p-5">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Service Request
                </p>

                <h3 className="mt-1 text-xl font-bold text-[#142d4e]">
                  {item.service_category}
                </h3>
              </div>

              <span className={`status-badge ${
                item.status === "pending"
                  ? "bg-amber-100 text-amber-700"
                  : item.status === "approved"
                  ? "bg-teal-100 text-teal-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {item.status}
              </span>

            </div>

            {/* Card Content */}
            <div className="space-y-5 p-5">

              {/* Customer Details */}
              <div>
                <h4 className="job-section-title">
                  <i className="fa-solid fa-user text-teal-700"></i>
                  Customer Information
                </h4>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">

                  <div className="job-info-box">
                    <p>Customer Name</p>
                    <h5>{item.customer_name}</h5>
                  </div>

                  <div className="job-info-box">
                    <p>Phone Number</p>
                    <h5>{item.phoneNo}</h5>
                  </div>

                  <div className="job-info-box sm:col-span-2">
                    <p>Address</p>
                    <h5>{item.address}</h5>
                  </div>

                </div>
              </div>

              {/* Booking Details */}
              <div>
                <h4 className="job-section-title">
                  <i className="fa-solid fa-calendar-check text-teal-700"></i>
                  Booking Details
                </h4>

                <div className="mt-3 flex flex-wrap gap-3">

                  <div className="job-detail-box">
                    <p>Booking ID</p>
                    <h5>#{item.id}</h5>
                  </div>

                  <div className="job-detail-box">
                    <p>Requested Date</p>
                    <h5>{item.bookingDta}</h5>
                  </div>

                </div>
              </div>

              {/* Description */}
              <div className="job-description">
                <p>Customer Description</p>
                <h5>{item.description}</h5>
              </div>

              {/* Buttons */}
              {item.status === "pending" && (
                <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-4">

                  <button className="approve-btn"
                  onClick={() => updateBookingStatus(item.id, "approved")}>
                    <i className="fa-solid fa-check mr-2"></i>
                    Approve
                  </button>

                  <button className="reject-btn"
                   onClick={() => updateBookingStatus(item.id, "rejected")}>
                    <i className="fa-solid fa-xmark mr-2"></i>
                    Reject
                  </button>

                </div>
              )}

            </div>
          </div>

        ))}

      </div>

      {/* Empty State */}
      {customerbooking.length === 0 && (
        <div className="no-jobs">
          <i className="fa-solid fa-briefcase text-4xl text-teal-700"></i>
          <h2>No Jobs Yet</h2>
          <p>Customer bookings will appear here.</p>
        </div>
      )}

    </div>


  )
}

export default ProviderJobs