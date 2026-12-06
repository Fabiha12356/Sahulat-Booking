import React from 'react'
import { useNavigate } from 'react-router-dom';

import "./ProviderDashboard.css";

const ProviderDashboard = () => {
    const nav = useNavigate()

const servicesAdd = ()=>{
     nav("/Addserves")
}


  return (
    <div className="provider-layout">

      {/* Sidebar */}
      <aside className="provider-sidebar">
        <h2 className="provider-logo">Sahulat</h2>

        <p className="sidebar-heading">MENU</p>

        <nav>
          <a href="#dashboard" className="sidebar-link active">Dashboard</a>
          <a href="#services" className="sidebar-link">My Services</a>
          <a href="#bookings" className="sidebar-link">Bookings</a>
          <a href="#completed" className="sidebar-link">Completed Jobs</a>
          <a href="#profile" className="sidebar-link">My Profile</a>
        </nav>

        <button className="logout-btn">Logout</button>
      </aside>

      {/* Main Content */}
      <main className="provider-main">

        <header className="provider-header">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome to your service provider panel</p>
          </div>

          <div className="provider-user">
            <div className="user-avatar">P</div>
            <span>Provider</span>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome-section" id="dashboard">
          <h1>Welcome, Service Provider!</h1>
          <p>Manage your services and customer bookings here.</p>
        </section>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <h3>Total Services</h3>
            <h1>0</h1>
          </div>

          <div className="stat-card">
            <h3>Pending Bookings</h3>
            <h1>0</h1>
          </div>

          <div className="stat-card">
            <h3>Accepted Bookings</h3>
            <h1>0</h1>
          </div>

          <div className="stat-card">
            <h3>Completed Jobs</h3>
            <h1>0</h1>
          </div>

        </section>

        {/* Bottom Sections */}
        <section className="dashboard-bottom">

          <div className="dashboard-box" id="bookings">
            <h3>Recent Bookings</h3>
            <p>No bookings available yet.</p>
          </div>

          <div className="dashboard-box">
            <h3>Account Status</h3>
            <span className="pending-status">Pending Approval</span>
            <p>Your account is waiting for admin approval.</p>
          </div>

        </section>

        {/* My Services */}
        <section className="content-box" id="services">
          <div className="content-title">
            <h2>My Services</h2>
            <button className="add-btn" onClick={servicesAdd}>+ Add Service</button>
          </div>
          <p>You have not added any services yet.</p>
        </section>

        {/* Completed Jobs */}
        <section className="content-box" id="completed">
          <h2>Completed Jobs</h2>
          <p>No completed jobs yet.</p>
        </section>

        {/* Profile */}
        <section className="content-box" id="profile">
          <h2>My Profile</h2>
          <p>Provider profile information will appear here.</p>
        </section>

      </main>
    </div>
  );
};




export default ProviderDashboard