
# 🌟 Sahulat – Service Booking Platform

**Sahulat** is a service booking platform built with React and Supabase. It connects customers with service providers and allows providers to manage their services and customer bookings through a role-based dashboard.

## 📸 Project Screenshots

### Login & Signup
![Authentication](./screenshots/auth.png)
<img width="1301" height="538" alt="image" src="https://github.com/user-attachments/assets/7ebec0fd-dec5-4b0d-9f89-4f218b140c99" />


### Admin Dashboard
![Admin Dashboard](./screenshots/admin-dashboard.png)
<img width="1347" height="636" alt="image" src="https://github.com/user-attachments/assets/df2c93c4-c965-4b28-94e4-112c8763ca1d" />


### Provider Dashboard
![Provider Dashboard](./screenshots/provider-dashboard.png)
<img width="1328" height="644" alt="image" src="https://github.com/user-attachments/assets/38e32dac-73d6-4986-9fa4-450c8ca70c73" />


### Customer Dashboard
![Customer Dashboard](./screenshots/customer-dashboard.png)
<img width="1346" height="546" alt="image" src="https://github.com/user-attachments/assets/5893e6eb-fc94-4888-ae4f-51a345490cd4" />


### Booking Management
![Booking Management](./screenshots/bookings.png)
<img width="1311" height="630" alt="image" src="https://github.com/user-attachments/assets/219629d4-1779-4448-87d2-77a8062057ae" />


## ✨ Features

### 👤 Customer
- Sign up and log in.
- Browse admin-approved services.
- View service provider information.
- Book services through a booking form.
- View personal booking requests.
- Track booking status.

### 🛠️ Service Provider
- Create and manage services.
- Submit services for admin approval.
- View service approval status.
- Receive customer booking requests.
- Accept or reject bookings.
- Manage jobs through the dashboard.

### 🛡️ Admin
- View provider services.
- View provider information.
- Approve or reject submitted services.
- Manage service approval workflow.

## 🧰 Technologies Used

- React.js
- JavaScript
- Tailwind CSS
- CSS
- Supabase
- Supabase Authentication
- Supabase Database
- Supabase Row Level Security (RLS)
- Supabase Realtime

## 🔄 How It Works

1. Customers and service providers create accounts.
2. Providers add their services.
3. Admin reviews and approves or rejects services.
4. Approved services become visible to customers.
5. Customers book their required services.
6. Booking requests appear in the relevant provider's dashboard.
7. Providers accept or reject booking requests.
8. Customers can track their booking status.

## 🔐 Database & Security

- Supabase Authentication for user accounts.
- Role-based access for customers, providers, and admin.
- Database relationships using user IDs and service IDs.
- Row Level Security (RLS) policies to protect user data.
- Realtime updates for service approval status.

## ⚙️ Installation & Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd sahulat
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure your Supabase project and credentials in your Supabase configuration file.

5. Start the development server:

   ```bash
   npm run dev
   ```

## 👩‍💻 Developer

**Fabiha M Sohail**

Aspiring MERN Stack Developer

- GitHub: YOUR_GITHUB_PROFILE_URL

---

⭐ If you like this project, consider giving it a star!
