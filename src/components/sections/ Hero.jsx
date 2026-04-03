import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';


export default function Hero() {
  const logoImage='https://i.ibb.co/xSkWsjd6/Screenshot-1.jpg'
  const { currentTheme } = useTheme();

  return (
    <div className="min-h-screen/2 flex flex-col items-center justify-center px-4 py-20">
      {/* النص الرئيسي مع أنيميشن */}
      <motion.p
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, type: "spring" }}
        className="text-2xl md:text-7xl font-extrabold text-center mb-2"
      >
        مبادرة شباب فاحل
      </motion.p>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-xl md:text-5xl text-center mb-2 font-semibold"
      >
      Fahel Youth Initiative
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-sm md:text-3xl text-center  font-semibold"
      >
      مبادرة تطوعيّة محلية من شباب فاحل لخدمة أبناء القرية 
      </motion.p>
      
      {/* اللوجو مع أنيميشن صعود وهبوط */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mb-16"
      >
        <div className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1 shadow-2xl">
          <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden">
          
           <img 
              src={logoImage} 
              alt="fahelLogo" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
            
          </div>
        </div>
        
      </motion.div>
  
    </div>
  );
}