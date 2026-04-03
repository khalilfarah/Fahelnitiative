import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Users, Clock, ZapIcon, Cpu } from 'lucide-react';

export default function Features() {
  const features = [
    { icon:ZapIcon , title: " خدمات مجانية ", description: "نقدم خدماتنا بأسعار شبه مجانية ومناسبة للجميع" },
    { icon:Award , title: "شهادات فخرية", description: "نمنح شهادات فخرية للمشاركين" },
    { icon: BookOpen, title: "طرق تعليمية مميزة", description: "أساليب عصرية وتفاعلية" },
    { icon: Users, title: "كفاءات عالية", description: "فريق من المدربين المتميزين" },
    { icon: Cpu, title: "تقنيات حديثة", description: "نواكب أحدث التقنيات التعليمية" },
    { icon: Clock, title: "مرونة في المواعيد", description: "جدول مرن يناسب الجميع" },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold py-3 text-center">مميزاتنا</h2>
          <div className=" mx-auto w-3/4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8  "></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-300"
              >
                <feature.icon className="w-12 h-12 mx-auto mb-4 text-blue-500" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}