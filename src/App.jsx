import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './layout/Navbar.jsx';
import DashboardHome from './pages/DashboardHome.jsx';
import MyTickets from './pages/TicketManagement/MyTickets.jsx';
import RaiseTicket from './pages/TicketManagement/RaiseTicket.jsx';
import TicketDetail from './pages/TicketManagement/TicketDetail.jsx';
import TicketAdmin from './pages/Admin/TicketAdmin.jsx';
import UserManagement from './pages/Admin/UserManagement.jsx';
import Reports from './pages/Admin/Reports.jsx';
import Profile from './pages/Profile.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AuthContext from './context/AuthContext.jsx';

const App = () => {
  const { user } = useContext(AuthContext);
  const role = user?.role || 'customer';
  return (
    <Router>
      <div className="app-container">
        {/* Navbar without sidebar overlay */}
        <Navbar />
        <div className="main-content">
          <div className="page-wrapper">
            <Routes>
              <Route path="/" element={<ProtectedRoute component={DashboardHome} />} />
              <Route path="/my-tickets" element={<ProtectedRoute component={MyTickets} />} />
              <Route path="/raise-ticket" element={<ProtectedRoute allowedRoles={['customer']} component={RaiseTicket} />} />
              <Route path="/profile" element={<ProtectedRoute component={Profile} />} />
              {/* Admin routes */}
               <Route path="/ticket/:id" element={<ProtectedRoute component={TicketDetail} />} />
              <Route path="/admin/tickets" element={<ProtectedRoute allowedRoles={['superadmin', 'admin']} component={TicketAdmin} />} />
              <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['superadmin', 'admin']} component={UserManagement} />} />
              <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['superadmin', 'admin']} component={Reports} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;


