import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Applications from "./pages/Applications";
import WorkLog from "./pages/WorkLog";
import ViewWorkLogs from "./pages/Viewworklogs";
import AdminDashboard from "./pages/AdminDashboard";
import CreateProject from "./pages/CreateProject"; 
import MyApplications from "./pages/MyApplications" 
import UploadCSV from "./pages/UploadCSV";
import TechLeadDashboard from "./pages/TechLeadDashboard";
import Profile from "./pages/Profile";
import User from "./pages/User";
import Notifications from "./pages/Notifications";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Register />} />
        <Route path="/upload-csv" element={<UploadCSV />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/worklog" element={<WorkLog />} />
        <Route path="/viewworklogs" element={<ViewWorkLogs  />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/create-project" element={<CreateProject />} />
        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/techlead" element={<TechLeadDashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/user" element={<User />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;