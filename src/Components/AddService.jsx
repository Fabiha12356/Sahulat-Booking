import React from 'react'
import "./AddService.css"
import { supabase } from '../SupabaseClient'
import { useNavigate } from 'react-router-dom'

const AddService = () => {

const addservicesform = async(e)=>{
      e.preventDefault()
    const nav = useNavigate()
  
    console.log("Addservicesform")
         let userData = new FormData(e.target)
   let userInfo = Object.fromEntries(userData)
   console.log(userInfo);

   const { data: { user }, error } = await supabase.auth.getUser();
   console.log(error)

   //Insert;-

     const { error:insertError } = await supabase
     .from('provider_services')
     .insert(
       {
           "category": userInfo.service_category,
           "description": userInfo.description,
           "min-prise":userInfo.min_price,
           "max-prise":userInfo.max_price,
           "users-id" : user.id
       }
     )
      if(insertError){
        console.log(insertError)
        return;
       }else{
        console.log("insert!!")
        nav("/providerdashboard",{
            state : {condition : false}
        })
       }
}

  return (

    <div className="add-service-page min-h-screen bg-[#f0fdf8] p-5 md:p-10">

      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#0f766e] mb-2">
            PROVIDER DASHBOARD / MY SERVICES
          </p>

          <h1 className="text-2xl md:text-3xl font-extrabold text-[#142d4e]">
            Add New Service
          </h1>

          <p className="text-slate-500 mt-2">
            Provide your service details to reach more customers.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 md:p-8">

          <div className="flex items-center gap-3 mb-7">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0f766e] flex items-center justify-center text-xl">
              <i className="fa-solid fa-briefcase"></i>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#142d4e]">
                Service Information
              </h2>
              <p className="text-sm text-slate-500">
                Fill in the details below
              </p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={addservicesform}>

            {/* Category */}
            <div>
              <label className="service-label">Service Category</label>

              <select name="service_category" className="service-input">
                <option value="">Select your service</option>
                <option value="Electrician">Electrician</option>
                <option value="Plumber">Plumber</option>
                <option value="Cleaning">Cleaning</option>
                <option value="AC Repair">AC Repair</option>
                <option value="Carpenter">Carpenter</option>
                <option value="Painter">Painter</option>
              </select>
            </div>

           

            {/* Price */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className="service-label">Minimum Price (Rs.)</label>
                <input
                  type="number"
                  name="min_price"
                  placeholder="e.g. 1000"
                  className="service-input"
                />
              </div>

              <div>
                <label className="service-label">Maximum Price (Rs.)</label>
                <input
                  type="number"
                  name="max_price"
                  placeholder="e.g. 5000"
                  className="service-input"
                />
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="service-label">Service Description</label>

              <textarea
                name="description"
                rows="5"
                placeholder="Describe your services and experience..."
                className="service-input resize-none"
              ></textarea>
            </div>

            {/* Approval Note */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex gap-3">
              <i className="fa-solid fa-circle-info text-[#0f766e] mt-1"></i>

              <p className="text-sm text-slate-600">
                Your service will be submitted for admin approval.
                Customers can view it after approval.
              </p>
            </div>

            {/* Submit - UI only */}
            <button
              type="submit"
              className="w-full bg-[#142d4e] hover:bg-[#0f766e] text-white font-bold py-3 rounded-xl transition duration-300"
            >
              Submit Service
              <i className="fa-solid fa-arrow-right ml-2"></i>
            </button>

          </form>

        </div>
      </div>
    </div>

  )
}

export default AddService