import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Overview from './pages/Admin/Overview'
import Team from './pages/Team/Team'
import Notifications from './pages/Notifications/Notifications'
import Settings from './pages/Settings/Settings'
import Profile from './pages/Profile/Profile'
import Project from './pages/Project/Project'
import Client from './pages/Client/Client'
import Testimonials from './pages/Testimonials/Testimonials'
import Addproject from './pages/Addproject/Addproject'

const App = () => {
  return (
    <Routes>
      <Route path="/admin" element={<Layout />}>
        <Route index element={<Overview />} />

        <Route path="projects" element={<Project />} />

        <Route path="clients" element={<Client />} />

        <Route
          path="analytics"
          element={<div className="p-8 font-bold">Analytics Page</div>}
        />

        <Route path="testimonials" element={<Testimonials />} />

        <Route path="team" element={<Team />} />
        <Route path="notifications" element={<Notifications />} />

        <Route path="settings" element={<Settings />} />
        <Route
          path="support"
          element={<div className="p-8 font-bold">Support Page</div>}
        />
        <Route path="profile" element={<Profile />} />
        <Route path="" element={<Addproject />} />
      </Route>

      <Route
        path="/login"
        element={<div className="p-8 font-bold">Login Page</div>}
      />
    </Routes>
  );
}

export default App