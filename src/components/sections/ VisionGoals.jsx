import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, TrendingUp } from 'lucide-react';

export default function VisionGoals() {
  return (
    <section className="py-10 px-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
      <h1 className="text-3xl md:text-5xl font-bold py-3 text-center">
        أهدافنا ورؤيتنا
      </h1>
      <div className=" mx-auto w-3/4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8  "></div>
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-white/10 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <Eye className="w-12 h-12 mb-4 text-blue-500 " />
              <h3 className="text-3xl font-bold mb-4">رؤيتنا</h3>
            </div>
            <p className="text-lg leading-relaxed text-center">
              أن نكون المبادرة الشبابية الرائدة في المنطقة،وأنْ نصنع جيلاً واعياً
              ومتمكناً يساهم في بناء مجتمع متطور ومستدام.
            </p>
          </motion.div>

          <motion.div
           
            className="p-8 rounded-2xl bg-white/10 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <Target className="w-12 h-12 mb-4 text-blue-500" />
              <h3 className="text-3xl font-bold mb-4">أهدافنا</h3>
            </div>
            <ul className="space-y-3 text-md md:text-lg list-disc list-inside" dir="rtl">
              <li> تطوير المهارات التقنية والتعليمية للشباب</li>
              <li>تقديم برامج تدريبية بأسعار رمزية</li>
              <li>توسيع نطاق التأثير المجتمعي</li>
              <li>جعل أفراد القرية منتجين لا مستهلكين</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}