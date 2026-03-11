import React, { useState } from 'react'; 
import { motion } from 'framer-motion';
import { User, Lock, ArrowRight, UserPlus } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios'; // 1. استدعاء axios للربط مع السيرفر

const Login = () => {
  const navigate = useNavigate();
  
  // 2. الـ States باش نحفظو البيانات اللي يكتبها المستخدم
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 3. نبعثو الإيميل والمودباس للسيرفر (Node.js) اللي يخدم على البورت 5000
      const res = await axios.post('http://localhost:5000/login', { 
        email: email, 
        password: password 
      });

      if (res.data.Status === "Success") {
        // 4. إذا السيرفر لقاهم في الـ Database، نخبيو الـ Token
        localStorage.setItem("token", res.data.Token);
        
        // 5. التوجيه الذكي حسب الـ Email (أو الـ Role من السيرفر)
        if (email.endsWith('@cni.tn')) {
          navigate('/dashboard');
        } else {
          navigate('/selection');
        }
      } else {
        // 6. إذا السيرفر رجع "Error" (مودباس غلط مثلاً)
        alert(res.data.Message || "Email ou mot de passe incorrect!");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Impossible de contacter le serveur. التأكد من تشغيل Node.js و XAMPP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 overflow-hidden relative">
      
      {/* الأنميشن والخلفية متاعك */}
      <motion.div 
        initial={{ top: -100, left: -100, opacity: 0 }}
        animate={{ top: 40, left: 40, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, type: "spring" }}
        className="absolute w-20 h-20 border-t-2 border-l-2 border-blue-500/40 rounded-tl-3xl hidden md:block"
      />
      <motion.div 
        initial={{ bottom: -100, right: -100, opacity: 0 }}
        animate={{ bottom: 40, right: 40, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, type: "spring" }}
        className="absolute w-20 h-20 border-b-2 border-r-2 border-blue-500/40 rounded-br-3xl hidden md:block"
      />

      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 100, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="bg-[#0f172a]/80 backdrop-blur-xl p-10 rounded-[35px] shadow-[0_0_50px_rgba(0,0,0,0.8)] w-full max-w-md border border-blue-500/20 relative z-10"
      >
        
        {/* اللوجو */}
        <div className="flex justify-center mb-10">
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="bg-gradient-to-tr from-cyan-400 to-blue-600 p-[3px] rounded-[40px] shadow-[0_0_30px_rgba(34,211,238,0.2)]"
          >
            <div className="bg-[#0f172a] p-6 rounded-[37px] border border-white/5">
              <img src="/logocni.png" alt="CNI" className="w-28 h-28 object-contain" />
            </div>
          </motion.div>
        </div>

        <h2 className="text-white text-3xl font-black text-center mb-8 tracking-tighter">
          PORTAL <span className="text-blue-500">CNI</span>
        </h2>

        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* Input Email */}
          <div className="group relative">
            <User className="absolute left-4 top-4 text-gray-500 group-focus-within:text-blue-400 transition-all" size={20} />
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email professionnel"
              className="w-full bg-[#1e293b]/50 border border-blue-500/10 rounded-2xl py-4 px-12 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
            />
          </div>

          {/* Input Password */}
          <div className="group relative">
            <Lock className="absolute left-4 top-4 text-gray-500 group-focus-within:text-blue-400 transition-all" size={20} />
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className="w-full bg-[#1e293b]/50 border border-blue-500/10 rounded-2xl py-4 px-12 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg"
          >
            {loading ? "Connexion..." : "Se Connecter"}
            <ArrowRight size={20} />
          </motion.button>

          <div className="text-center pt-4">
            <Link to="/register" className="inline-flex items-center gap-2 text-blue-400 hover:text-cyan-300 transition-all font-medium">
              <UserPlus size={18} />
              <span className="text-sm">Créer un compte stagiaire</span>
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;