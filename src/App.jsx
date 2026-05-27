import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './layout/Navbar.jsx';
import Sidebar from './layout/Sidebar.jsx';
import DashboardHome from './pages/DashboardHome.jsx';
import MyTickets from './pages/TicketManagement/MyTickets.jsx';
import RaiseTicket from './pages/TicketManagement/RaiseTicket.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Mock auth context for demo purposes
const mockUser = {
  role: 'customer', // options: superadmin, admin, agent, customer
  name: 'John Doe',
};

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Navbar user={mockUser} />
        <div className="main-content">
          <Sidebar role={mockUser.role} />
          <div className="page-wrapper">
            <Routes>
              <Route
                path="/"
                element={<ProtectedRoute role={mockUser.role} component={DashboardHome} />}
              />
              <Route
                path="/my-tickets"
                element={<ProtectedRoute role={mockUser.role} component={MyTickets} />}
              />
              <Route
                path="/raise-ticket"
                element={<ProtectedRoute role={mockUser.role} component={RaiseTicket} />}
              />
              {/* Add more routes as needed */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;
