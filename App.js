import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard"; 
import WaitingApproval from "./pages/WaitingApproval";
import StudentDashboard from "./pages/StudentDashboard"; 
import SelectionPage from "./pages/SelectionPage"; 
import FormationSpace from "./pages/FormationSpace"; 

// --- 1. الـ ProtectedRoute (العسّاس) ---
// هذا يمنع أي حد يدخل لباج وهو مش عامل Login
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    // إذا ما فماش توكن، يبعثو لباج الـ Login طول ويفسخ الـ History
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* --- المسارات المفتوحة (Public) --- */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* --- المسارات المحميّة (Private) --- */}
        {/* أي باج تحبها ما تتحلش إلا بـ Login، حطها وسط <ProtectedRoute> */}
        
        <Route path="/selection" element={
          <ProtectedRoute> <SelectionPage /> </ProtectedRoute>
        } />
        
        <Route path="/waiting-approval" element={
          <ProtectedRoute> <WaitingApproval /> </ProtectedRoute>
        } />
        
        <Route path="/dashboard" element={
          <ProtectedRoute> <Dashboard /> </ProtectedRoute>
        } />
        
        <Route path="/student-dashboard" element={
          <ProtectedRoute> <StudentDashboard /> </ProtectedRoute>
        } />

        <Route path="/formation-space" element={
          <ProtectedRoute> <FormationSpace /> </ProtectedRoute>
        } />

        {/* إذا كتب أي حاجة غلطة في الـ URL يرجعو لباج الـ Login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;