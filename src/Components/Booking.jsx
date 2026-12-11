import React from 'react'
import "./Booking.css"
import { supabase } from '../SupabaseClient'
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const Booking = () => {
        const [selectedService, setSelectedService] = useState([]);

    const location = useLocation()
     const service_id = location.state?.service_id;
  const provider_id = location.state?.provider_id;
  const wholedta = location.state?.wholedta;


console.log(service_id)
console.log(provider_id)
console.log(wholedta)



    const bookingFormDta = async(event)=>{
    event.preventDefault()
        console.log("formm")
         console.log("okkk")
   let userData = new FormData(event.target)
   let userInfo = Object.fromEntries(userData)
   console.log(userInfo)
     event.target.reset()

  if (Object.values(userInfo).some(fields => !fields.trim())){
    return;
   }


     const { data: { user }, error } = await supabase.auth.getUser();
      console.log(error)

      
   

//InserT:-
 const { error:insertError } = await supabase
     .from('Booking')
     .insert(
       {
           "description": userInfo.description,
            "address" : userInfo.address,
            "phoneNo" : userInfo.phoneNo,
            "bookingDta" : userInfo.date,
             "customer_id": user.id,
            "service_id": service_id,
           "provider_id": provider_id,
           "status" : "pending"
       }
     )
     if(insertError){
        console.log(insertError)
             Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Try Again",
         });
         return;
     }else{
        console.log("done")
             Swal.fire({
  title: "BookinG!",
  icon: "success",
  draggable: true
});
     }


    }

 useEffect(()=>{
            async function getCustomerBooking(params) {
                const { data: { user }, error } = await supabase.auth.getUser();
       console.log(error)
    console.log(user.id)


            const { data, error:geterror } = await supabase
      .from("Booking")
      .select("*")
      .eq("customer_id", user.id);
    console.log(data)
   setSelectedService(data)
    
       if(geterror){
            console.log(geterror)
        }else{
            console.log(data)
        }
            }
             // First time services fetch
      getCustomerBooking();
    
      // Realtime subscription
    //   const channel = supabase
    //     .channel("Booking-changes")
    //     .on(
    //       "postgres_changes",
    //       {
    //         event: "*",
    //         schema: "public",
    //         table: "provider_services"
    //       },
    //       () => {
    //         getCustomerBooking();
    //       }
    //     )
    //     .subscribe();
    
    //   // Cleanup
    //   return () => {
    //     supabase.removeChannel(channel);
    //   };
     
        },[])




  return (
    <div className="booking-page min-h-screen bg-[#f0fdf8] p-5 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#142d4e]">
          My Bookings
        </h1>
        <p className="text-slate-500 mt-2">
          Book services and track your service requests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Booking Form */}
        <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6 md:p-8">

          <div className="mb-7">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f766e] flex items-center justify-center text-xl mb-4">
              <i className="fa-solid fa-calendar-plus"></i>
            </div>

            <h2 className="text-2xl font-bold text-[#142d4e]">
              Book a Service
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Fill in your details to confirm your booking.
            </p>
          </div>

          <form className="space-y-5" onSubmit={bookingFormDta}>

            {/* Address */}
            <div>
              <label className="booking-label">Your Address</label>
              <input
                type="text"
                placeholder="Enter your complete address"
                className="booking-input"
                name='address'
              />
            </div>

            {/* Phone */}
            <div>
              <label className="booking-label">Phone Number</label>
              <input
                type="tel"
                placeholder="03XX-XXXXXXX"
                className="booking-input"
                name='phoneNo'
              />
            </div>

            {/* Date */}
            <div>
              <label className="booking-label">Preferred Date</label>
              <input
                type="date"
                className="booking-input"
                name='date'
              />
            </div>

            {/* Problem */}
            <div>
              <label className="booking-label">Describe Your Problem</label>
              <textarea
                rows="4"
                placeholder="Tell us what service you need..."
                className="booking-input resize-none"
                name='description'
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#142d4e] text-white py-3.5 rounded-xl font-bold hover:bg-[#0f766e] transition"
            >
              Confirm Booking
              <i className="fa-solid fa-arrow-right ml-2"></i>
            </button>

          </form>
        </section>

        {/* My Bookings */}
        <section>

          <div className="mb-5">
            <h2 className="text-2xl font-bold text-[#142d4e]">
              Your Service Requests
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Track the status of your bookings.
            </p>
          </div>

          {/* Sample Booking Card */}
          <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-6 hover:shadow-lg transition">

            {/* <div className="flex justify-between items-start gap-3 mb-5">

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f766e] flex items-center justify-center text-xl">
                  <i className="fa-solid fa-snowflake"></i>
                </div>

                <div>
                  <h3 className="font-extrabold text-lg text-[#142d4e]">
                    AC Repair
                  </h3>
                  <p className="text-sm text-slate-500">
                    By Fabiha Sohail
                  </p>
                </div>
              </div>

              <span className="pending-badge">
                <i className="fa-solid fa-clock mr-1"></i>
                Pending
              </span>

            </div>

            <div className="border-t border-slate-100 pt-4 space-y-3">

              <div className="flex items-center gap-3 text-sm text-slate-600">
                <i className="fa-solid fa-hashtag text-[#0f766e] w-4"></i>
                Booking ID: SH-2026-0001
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600">
                <i className="fa-solid fa-calendar text-[#0f766e] w-4"></i>
                15 December 2026
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600">
                <i className="fa-solid fa-location-dot text-[#0f766e] w-4"></i>
                Karachi, Pakistan
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-600">
                <i className="fa-solid fa-message text-[#0f766e] w-4 mt-1"></i>
                AC is not cooling properly.
              </div>

            </div>

            <div className="mt-5 bg-amber-50 border border-amber-100 rounded-xl p-3">
              <p className="text-sm text-amber-700 font-medium">
                <i className="fa-solid fa-hourglass-half mr-2"></i>
                Waiting for provider confirmation.
              </p>
            </div> */}
            {/* Dynamic Booking Cards */}

{selectedService.length > 0 ? (
  selectedService.map((item) => (
    <div
      key={item.id}
      className="bg-white rounded-2xl border
       border-emerald-100 shadow-sm p-6 hover:shadow-lg transition mb-5"
    >

      <div className="flex justify-between items-start gap-3 mb-5">

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f766e] flex items-center justify-center text-xl">
            <i className="fa-solid fa-calendar-check"></i>
          </div>

          <div>
            <h3 className="font-extrabold text-lg text-[#142d4e]">
              Booking #{item.id}
            </h3>

            <p className="text-sm text-slate-500">
              Service ID: {item.service_id}
            </p>
          </div>
        </div>

        <span className="pending-badge">
          {item.status || "Pending"}
        </span>

      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">

        <div className="flex items-center gap-3 text-sm text-slate-600">
          <i className="fa-solid fa-hashtag text-[#0f766e] w-4"></i>
          Booking ID: {item.id}
        </div>

        <div className="flex items-center gap-3 text-sm text-slate-600">
          <i className="fa-solid fa-calendar text-[#0f766e] w-4"></i>
          {item.bookingDta}
        </div>

        <div className="flex items-center gap-3 text-sm text-slate-600">
          <i className="fa-solid fa-location-dot text-[#0f766e] w-4"></i>
          {item.address}
        </div>

        <div className="flex items-center gap-3 text-sm text-slate-600">
          <i className="fa-solid fa-phone text-[#0f766e] w-4"></i>
          {item.phoneNo}
        </div>

        <div className="flex items-start gap-3 text-sm text-slate-600">
          <i className="fa-solid fa-message text-[#0f766e] w-4 mt-1"></i>
          {item.description}
        </div>

      </div>

      <div className="mt-5 bg-amber-50 border border-amber-100 rounded-xl p-3">
        <p className="text-sm text-amber-700 font-medium">
          <i className="fa-solid fa-hourglass-half mr-2"></i>
          Your service request is {item.status || "Pending"}.
        </p>
      </div>

    </div>
  ))
) : (
  <p className="text-slate-500 bg-white p-5 rounded-xl">
    You haven't booked any services yet.
  </p>
)
}

          </div>

        </section>

      </div>
    </div>
  );
};



export default Booking