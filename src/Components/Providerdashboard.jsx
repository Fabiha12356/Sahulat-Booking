import React from 'react'
import "./Providerdashboard.css"

const Providerdashboard = () => {
 
  return (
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

          <a href="#" className="provider-nav">
            <i className="fa-solid fa-briefcase w-5"></i>
            My Jobs
          </a>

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

            <button className="bg-[#142d4e] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#0f766e] transition">
              <i className="fa-solid fa-plus mr-2"></i>
              Add Service
            </button>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-emerald-50 text-[#0f766e] rounded-xl flex items-center justify-center text-2xl">
                <i className="fa-solid fa-bolt"></i>
              </div>

              <div>
                <h3 className="font-bold text-[#142d4e]">
                  Electrical Services
                </h3>
                <p className="text-sm text-slate-500">
                  Home Electrical Repair
                </p>
                <p className="text-sm font-semibold text-[#0f766e] mt-1">
                  Starting from Rs. 1,000
                </p>
              </div>
            </div>

            <span className="bg-emerald-50 text-[#0f766e] px-3 py-2 rounded-full text-xs font-bold">
              My Service
            </span>

          </div>
        </section>

        {/* Recent Jobs */}
        <section>

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-[#142d4e]">
              Recent Jobs
            </h2>

            <button className="text-sm font-bold text-[#0f766e]">
              View All
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

            {/* Job 1 */}
            <div className="p-5 border-b border-slate-100">

              <div className="flex flex-wrap justify-between items-center gap-3">

                <div>
                  <h3 className="font-bold text-[#142d4e]">
                    Electrical Repair
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Customer: Ali Ahmed
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    SH-2026-0001
                  </p>
                </div>

                <span className="bg-amber-100 text-amber-700 px-3 py-2 rounded-full text-xs font-bold">
                  Pending
                </span>

              </div>

              <div className="flex flex-wrap gap-3 mt-5">
                <button className="bg-[#0f766e] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-teal-800 transition">
                  Accept
                </button>

                <button className="border border-red-200 text-red-600 px-5 py-2 rounded-lg text-sm font-semibold hover:bg-red-50 transition">
                  Reject
                </button>
              </div>

            </div>

            {/* Job 2 */}
            <div className="p-5">

              <div className="flex flex-wrap justify-between items-center gap-3">

                <div>
                  <h3 className="font-bold text-[#142d4e]">
                    Home Electrical Work
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Customer: Sara Khan
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    SH-2026-0002
                  </p>
                </div>

                <span className="bg-blue-100 text-blue-700 px-3 py-2 rounded-full text-xs font-bold">
                  In Progress
                </span>

              </div>

              <div className="mt-5">
                <button className="bg-[#142d4e] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#0f766e] transition">
                  Mark as Completed
                </button>
              </div>

            </div>

          </div>
        </section>

      </main>
    </div>
  );
};




export default Providerdashboard