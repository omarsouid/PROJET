import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, ArrowLeft, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const WaitingApproval = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 overflow-hidden relative">
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#0f172a]/90 backdrop-blur-xl p-10 rounded-[35px] shadow-2xl w-full max-w-md border border-blue-500/20 text-center relative z-10"
      >
        {/* Animated Icon */}
        <motion.div 
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="flex justify-center mb-6"
        >
          <div className="bg-blue-500/10 p-6 rounded-full border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <Clock className="text-blue-400" size={50} />
          </div>
        </motion.div>

        <h2 className="text-white text-2xl font-black mb-4 uppercase tracking-tight">
          Inscription en attente
        </h2>
        
        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          Merci pour votre inscription ! Pour des raisons de sécurité, votre compte doit être 
          <span className="text-blue-400 font-bold"> validé par l'administrateur </span> 
          du CNI avant de pouvoir accéder au portail.
        </p>

        {/* Status Steps */}
        <div className="space-y-4 mb-8 text-left">
          <div className="flex items-center gap-3 text-green-400 bg-green-400/5 p-3 rounded-xl border border-green-400/10">
            <ShieldCheck size={18} />
            <span className="text-xs font-medium">Compte créé avec succès</span>
          </div>
          <div className="flex items-center gap-3 text-blue-400 bg-blue-400/5 p-3 rounded-xl border border-blue-400/10 animate-pulse">
            <Mail size={18} />
            <span className="text-xs font-medium">Vérification de l'adresse CNI en cours...</span>
          </div>
        </div>

        <Link to="/">
          <motion.button 
            whileHover={{ x: -5 }}
            className="text-gray-500 hover:text-white text-sm flex items-center justify-center gap-2 mx-auto transition-all"
          >
            <ArrowLeft size={16} /> Retour à l'accueil
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
};

export default WaitingApproval;