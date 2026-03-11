import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BriefcaseBusiness, ArrowRight, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SelectionPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 text-white relative overflow-hidden" dir="ltr">
      
      {/* Background Visual Effects */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px]"></div>
      </div>

      {/* Logout Button */}
      <button 
        onClick={() => navigate('/')}
        className="absolute top-8 right-8 flex items-center gap-2 text-gray-400 hover:text-white transition-all bg-white/5 px-4 py-2 rounded-xl border border-white/10"
      >
        <span>Déconnexion</span> <LogOut size={18} />
      </button>

      {/* Header Section */}
      <div className="text-center mb-16 relative z-10">
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter"
        >
          Bienvenue chez <span className="text-blue-500 text-glow">CNI</span>
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg font-medium"
        >
          Veuillez choisir votre espace de travail
        </motion.p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full relative z-10">
        
        {/* Card 1: STAGE / PFE */}
        <motion.div 
          whileHover={{ scale: 1.05, y: -10 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/student-dashboard')}
          className="group cursor-pointer bg-[#0f172a]/80 backdrop-blur-xl border border-white/5 p-10 rounded-[40px] hover:border-blue-500/50 transition-all shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <BriefcaseBusiness size={150} />
          </div>
          <div className="p-5 bg-blue-500/10 rounded-2xl w-fit text-blue-500 mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
            <BriefcaseBusiness size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Espace Stage</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Suivez votre projet, déposez vos rapports et gérez votre période de stage directement avec votre encadreur.
          </p>
          <div className="flex items-center gap-2 text-blue-500 font-bold group-hover:gap-4 transition-all">
            Entrer maintenant <ArrowRight size={20} />
          </div>
        </motion.div>

        {/* Card 2: FORMATION */}
        <motion.div 
          whileHover={{ scale: 1.05, y: -10 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/formation-space')}
          className="group cursor-pointer bg-[#0f172a]/80 backdrop-blur-xl border border-white/5 p-10 rounded-[40px] hover:border-purple-500/50 transition-all shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <GraduationCap size={150} />
          </div>
          <div className="p-5 bg-purple-500/10 rounded-2xl w-fit text-purple-500 mb-6 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
            <GraduationCap size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Espace Formation</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Découvrez les sessions disponibles, inscrivez-vous aux cours et obtenez vos certificats de formation.
          </p>
          <div className="flex items-center gap-2 text-purple-500 font-bold group-hover:gap-4 transition-all">
            Explorer les cours <ArrowRight size={20} />
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default SelectionPage;