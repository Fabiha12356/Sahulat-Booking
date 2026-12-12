import React from 'react'
import "./Admindashboard.css"
import { supabase } from '../../SupabaseClient';
import { useState,useEffect } from 'react';

const Admindashboard = () => {
    const [providerserv, setProviderServ] = useState([]);
  

  useEffect(() => {
 try{
     async function getServices() {
    const { data, error } = await supabase
      .from("provider_services")
      .select("*");

    if (error) {
      console.log(error);
      return;
    }else{
        console.log(data)
    }
          console.log(data);
          setProviderServ(data)



          const userIds = [...new Set(
  data.map(item => item["users-id"])
)];

const { data: users, error: userError } = await supabase
  .from("Users-data")
  .select("name, user_id")
  .in("user_id", userIds);


  const finalData = data.map(item => {
  const provider = users.find(
    user => user.user_id === item["users-id"]
  );

  return {
    ...item,
    providerName: provider?.name || "Unknown Provider"
  };
});

setProviderServ(finalData);


}



getServices();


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
        getServices();
      }
    )
    .subscribe();

  // Cleanup
  return () => {
    supabase.removeChannel(channel);
  };


 }catch(error){
    console.log(error)
  }
  
}, []);


const updateServiceStatus = async (id, status) => {

  const { error } = await supabase
    .from("provider_services")
    .update({ status: status })
    .eq("id", id);

  if (error) {
    console.log(error);
    return;
  }

  setProviderServ((prov) =>
    prov.map((item) =>
      item.id === id ? { ...item, status: status } : item
    )
  );


  Swal.fire({
  icon: status === "approved" ? "success" : "error",
  title: status === "approved" ? "Approved!" : "Rejected!",
  text: status === "approved"
    ? "Service approved successfully."
    : "Service rejected successfully.",
  confirmButtonColor: "#0f766e",
  timer: 1800,
  showConfirmButton: false
});


};
  return (


    <div className="admin-dashboard min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="admin-sidebar w-64 bg-[#142d4e] text-white p-6 hidden md:flex flex-col">
        <h1 className="text-2xl font-bold mb-10">
          Sahulat<span className="text-teal-400">.</span>
        </h1>

        <p className="text-xs text-slate-400 uppercase mb-4">Menu</p>

        <div className="flex flex-col gap-3">
          <div className="admin-menu active-menu">
            🏠 Dashboard
          </div>
          <div className="admin-menu">👥 Providers</div>
          <div className="admin-menu">🛠️ Services</div>
          <div className="admin-menu">📋 Bookings</div>
          <div className="admin-menu">⚙️ Settings</div>
        </div>

        <div className="mt-auto border-t border-slate-600 pt-5">
          <p className="font-semibold">Admin</p>
          <p className="text-xs text-slate-400">Administrator</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 min-w-0">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#142d4e]">
              Admin Dashboard
            </h2>
            <p className="text-slate-500 mt-1">
              Welcome back! Manage your Sahulat platform.
            </p>
          </div>

          <div className="bg-white px-4 py-3 rounded-xl shadow-sm">
            <p className="font-semibold text-[#142d4e]">👤 Admin</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <div className="admin-stat-card">
            <div className="text-3xl">👥</div>
            <p className="text-slate-500 text-sm mt-3">Total Providers</p>
            <h3 className="text-3xl font-bold text-[#142d4e]">--</h3>
          </div>

          <div className="admin-stat-card">
            <div className="text-3xl">🛠️</div>
            <p className="text-slate-500 text-sm mt-3">Total Services</p>
            <h3 className="text-3xl font-bold text-[#142d4e]">--</h3>
          </div>

          <div className="admin-stat-card">
            <div className="text-3xl">⏳</div>
            <p className="text-slate-500 text-sm mt-3">Pending Providers</p>
            <h3 className="text-3xl font-bold text-amber-500">--</h3>
          </div>

          <div className="admin-stat-card">
            <div className="text-3xl">📋</div>
            <p className="text-slate-500 text-sm mt-3">Pending Services</p>
            <h3 className="text-3xl font-bold text-teal-600">--</h3>
          </div>

        </div>

        {/* Providers */}
     

        {/* Services */}
        <section className="bg-white rounded-2xl shadow-sm p-5 md:p-6">

          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="text-xl font-bold text-[#142d4e]">
                Service Requests
              </h3>
              <p className="text-sm text-slate-500">
                Review services submitted by providers
              </p>
            </div>
            <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold">
              New Services
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {providerserv.map((item) => (
              <div key={item.id} className="admin-service-card">

                <div className="flex justify-between items-center mb-4">
                  <span className="text-3xl">🛠️</span>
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
                       <h1 className="font-bold text-lg text-[#142d4e]"> Provider: {item.providerName}</h1>
                <h4 className="font-bold text-lg text-[#142d4e]">
                  {item.category}
                </h4>

                <p className="text-sm text-slate-500 mt-2">
                  Provider: {item.description}
                </p>

                <p className="text-sm font-semibold text-teal-700 mt-3">
                  Rs. {item["min-prise"]}
                </p>

                <div className="flex gap-2 mt-5">
    
                  <button className='admin-reject flex-1 text-center"'
  onClick={() => updateServiceStatus(item.id, "approved")}>Approve</button>

<button className='admin-reject flex-1 text-center"'
  onClick={() => updateServiceStatus(item.id, "rejected")}>Reject</button>
                </div>

              </div>
            ))}

          </div>
        </section>

      </main>
    </div>


  )
}

export default Admindashboard