import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './store/AuthContext';
import ProtectedRoute from './components/Layout/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Doctors from './pages/Doctors';
import DoctorProfile from './pages/DoctorProfile';
import Appointments from './pages/Appointments';
import MedicalRecords from './pages/MedicalRecords';
import Profile from './pages/Profile';
import Home from './pages/Home';
import Messages from './pages/Messages';
import HelpCenter from './pages/HelpCenter';
import Settings from './pages/Settings';
import BookAppointment from './components/Appointments/BookAppointment';
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:id" element={<DoctorProfile />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/medical-records" element={<MedicalRecords />} />
            <Route path="/profile" element={<Profile />} />
            <Route path='/messages' element={<Messages/>}/>
            <Route path='/help-center' element={<HelpCenter/>}/>
            <Route path='/settings' element={<Settings/>}/>
            <Route path="/book-appointment" element={<BookAppointment />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" />} />
          
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;