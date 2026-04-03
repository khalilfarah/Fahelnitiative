import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { number: "20+", label: " عضو نشط حالياً", icon: Users },
    { number: "1000+", label: " مستفيد سابقاً من نشاطات المبادرة", icon: Heart },
    { number: "5+", label: "أقسام", icon: Target },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-5xl font-bold py-3 ">ُمَن نحن</h1>
          <div className=" mx-auto w-3/4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8  "></div>
          <p className="text-md max-w-2xl mx-auto text-center ">
            نَحنٌ مبادرة شبابية محلّية طموحة في قرية فاحل،نضم كفاءات وطاقات عالية لرفع سوية المجتمع والنهوض به نحو الأفضل.
            نؤمنُ بقدرةِ الشباب على إحداثِ التغيير الإيجابي من خلال العمل التطوعي الهادف
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-300"
            >
              <stat.icon className="w-12 h-12 mx-auto mb-4 text-blue-500" />
              <div className="text-4xl font-bold mb-2">{stat.number}</div>
              <div className="text-lg">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}