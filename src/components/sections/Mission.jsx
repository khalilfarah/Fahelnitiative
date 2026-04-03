import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Rocket, Lightbulb } from 'lucide-react';

export default function Mission() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        > 
          <h1 className="text-5xl md:text-5xl font-bold py-3 ">رِسالتنا</h1>
          <div className=" mx-auto w-3/4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8  "></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
              <MessageCircle className="w-12 h-12 mx-auto mb-4 text-blue-500" />
              <h3 className="text-2xl text-center font-extrabold mb-3">التمكين</h3>
              <p>تمكين الشباب بالمهارات والمعارف اللازمة لبناء مستقبلهم</p>
            </div>
            <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
              <Rocket className="w-12 h-12 mx-auto mb-4 text-blue-500" />
              <h3 className="text-2xl text-center font-extrabold mb-3">الابتكار</h3>
              <p>تقديم برامج تعليمية وتدريبية بأساليب عصرية مبتكرة</p>
            </div>
            <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
              <Lightbulb className="w-12 h-12 mx-auto mb-4 text-blue-500" />
              <h3 className="text-2xl text-center font-extrabold mb-3">التأثير</h3>
              <p>إحداث تأثير إيجابي ملموس في المجتمع المحلي</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}