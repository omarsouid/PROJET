import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. لازم هاذي باش تخدم navigate
import { LogOut } from 'lucide-react'; // 2. لازم هاذي باش تظهر الـ Icone

const Dashboard = () => {
  const navigate = useNavigate(); // 3. لازم تعرفها هنا وسط الـ Component

  // الـ Function متاع الخروج
  const handleLogout = () => {
    console.log("Logout clicked!"); // باش تتأكد اللي هي تخدم
    localStorage.clear();           // تفسخ كل شي (Token, User...)
    navigate('/', { replace: true }); // ترجعك للـ Login وتفسخ الـ History
  };

  return (
    <div className="p-8">
      {/* البلاصة اللي فيها الـ Bouton */}
      <div className="flex justify-end"> 
        <button 
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-bold transition-all shadow-lg shadow-red-500/20 active:scale-95"
        >
          <LogOut size={18} />
          Déconnexion
        </button>
      </div>

      {/* باقية الـ Dashboard متاعك هنا */}
      <h1 className="text-2xl font-bold mt-4">مرحباً بيك في الـ Dashboard</h1>
    </div>
  );
};

export default Dashboard;