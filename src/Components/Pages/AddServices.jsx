import React from 'react'

import"./AddServices.css"

import { supabase } from './Context/Config/SupabaseClient';


const AddServices = () => {

    const submitservices = async(e)=>{
 try{
           e.preventDefault()
        console.log("okk")
         let userData = new FormData(e.target)
   let userInfo = Object.fromEntries(userData)
   console.log(userInfo)

   const { error } = await supabase
     .from('Receipe')
     .insert(
       {
           "recipename" : userInfo.title,
           "description"   : userInfo.textarea,
             "StartingPrice"  : userInfo.price
       }
     )
// 
     if(error){
        console.log(error)
     }else{
        console.log("done")
     }
 }catch(error){
    console.log(error)
 }
    }

  return (
    <div className="add-service-container">
      <div className="add-service-card">

        <h2>Add New Service</h2>
        <p className="form-description">
          Add your service details below.
        </p>

        <form onSubmit={submitservices}>
          <div className="service-field">
            <label>Service Name</label>
            <input
              type="text"
              placeholder="e.g. Plumbing, Electrician"
              name='title'
            />
          </div>

          <div className="service-field">
            <label>Service Description</label>
            <textarea
              placeholder="Describe your service..."
              rows="4"
              name='textarea'
            />
          </div>

          <div className="service-field">
            <label>Price (PKR)</label>
            <input
              type="number"
              placeholder="Enter your price"
              name='price'
            />
          </div>

          <button type="submit" className="service-submit-btn">
            Add Service
          </button>
        </form>

      </div>
    </div>
  );
};



export default AddServices