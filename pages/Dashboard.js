import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // 1. زيد هاذي
import { Users, UserCheck, UserX, Clock, Search, LogOut, CheckCircle, XCircle } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate(); // 2. عرّف الـ navigate هنا

  const [users, setUsers] = useState([
    { id: 1, name: "Ayoub Dridi", email: "ayoub@cni.tn", status: "pending", date: "2024-03-01" },
    { id: 2, name: "Sami Ben Ali", email: "sami@gmail.com", status: "approved", date: "2024-02-28" },
    { id: 3, name: "Amira Omar", email: "amira@yahoo.fr", status: "pending", date: "2024-03-02" },
  ]);

  // 3. أعمل الـ Function متاع الخروج
  const handleLogout = () => {
    console.log("Logout clicked!");
    localStorage.clear(); 
    navigate('/', { replace: true }); 
  };

  const handleAction = (id, newStatus) => {
    setUsers(users.map(user => user.id === id ? { ...user, status: newStatus } : user));
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-4 md:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-black tracking-tighter uppercase text-blue-500">Admin Panel</h1>
          <p className="text-gray-500 text-sm">Gestion des demandes de stage</p>
        </div>
        
        {/* 4. أربط الـ onClick هنا */}
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500/10 text-red-500 px-4 py-2 rounded-xl border border-red-500/20 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
        >
          <LogOut size={18} /> Déconnexion
        </button>
      </div>

      {/* باقي الـ Code متاعك (Stats Cards & Table) يقعد كيف ما هو... */}
      {/* ... */}
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { label: "Total Stagiaires", val: users.length, icon: Users, color: "blue" },
          { label: "Approuvés", val: users.filter(u => u.status === 'approved').length, icon: UserCheck, color: "green" },
          { label: "En Attente", val: users.filter(u => u.status === 'pending').length, icon: Clock, color: "yellow" },
        ].map((stat, i) => (
          <motion.div key={i} whileHover={{ y: -5 }} className="bg-[#0f172a] p-6 rounded-[25px] border border-white/5 shadow-xl">
            <div className={`w-12 h-12 rounded-2xl bg-${stat.color}-500/10 flex items-center justify-center text-${stat.color}-500 mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-3xl font-bold mt-1">{stat.val}</h3>
          </motion.div>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-[#0f172a] rounded-[30px] border border-white/5 overflow-hidden shadow-2xl">
         {/* ... نفس الـ Table اللي بعثتها ... */}
         <div className="p-6 border-b border-white/5 flex flex-col md:flex-row justify-between gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2">Liste des Demandes</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input type="text" placeholder="Rechercher..." className="bg-[#1e293b] border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#1e293b]/30 text-gray-400 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Utilisateur</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{user.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      user.status === 'approved' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      {user.status === 'pending' && (
                        <>
                          <button onClick={() => handleAction(user.id, 'approved')} className="p-2 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition-all">
                            <CheckCircle size={18} />
                          </button>
                          <button onClick={() => handleAction(user.id, 'rejected')} className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                            <XCircle size={18} />
                          </button>
                        </>
                      )}
                      {user.status !== 'pending' && <span className="text-gray-600 text-xs italic">Traité</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;