import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Users,
  Star,
  Calendar,
  GraduationCap,
  Brush,
  Gift,
  Pill,
} from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      icon: Calendar,
      title: 'مطبخ رمضان 2025',
      description:
        'حققت المبادرة نجاحاً باهراً عام 2025 وأبرزت روح التعاون والنشاط في القرية طوال شهر رمضان، شارك في المطبخ الرمضاني ما يقارب 100 شخص',
      num: 4,
    },
    {
      icon: GraduationCap,
      title: 'دورات تعليمية مجانية',
      description:
        'حققت المبادرة نجاح باهر وساهمت في تمكين النشاط التعليمي بالقرية، شارك فيها ما يقارب 500 طالب من القرية',
      num: 5,
    },
    {
      icon: Brush,
      title: 'حملات ترميم طرقات و تنظيف المقابر',
      description:
        ' ساهمت المبادرة في حملات تنظيف لمقابر القرية وترميم الطرقات الرئيسة والفرعية في القريى سعياً منها لإبراز صورة حضارية وجمالية للقرية',
      num: 4,
    },
    {
      icon: Gift,
      title: 'توزيع المساعدات',
      description:
        ' ساهم أعضاء المبادرة في حملات توزيع سلل غذائية لما يُقارب 120 سلة غذائية في القرية وساهمت المبادرة أيضاً في توزيع حلويات للأطفال وثياب على مرحلتين ',
      num: 5,
    },
    {
      icon: Pill,
      title: 'الدعم الصحي ',
      description:
        ' توزيع أدوية لما يُقارب 350 عائلة في القرية لضمان كفاية المرضى لما يقارب شهرين ',
      num: 5,
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h1 className="text-3xl md:text-5xl font-bold py-3 text-center">
            إنجازاتنا السابقة
          </h1>
          <div className=" mx-auto w-3/4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8   "></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 " dir="rtl">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-[#1e3a5f]/30 backdrop-blur-sm p-0.5 rounded-2xl p-8 `}
              >
                <div className="flex flex-col md:flex items-center justify-center gap-2 md:gap-6 flex-wrap">
                  <achievement.icon className="w-12 h-12 text-orange-500" />
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-extrabold mb-3 text-center ">
                      {achievement.title}
                    </h3>
                    <p className="text-sm md:text-lg text-gray-300 text-center">
                      {achievement.description}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {[...Array(achievement.num)].map((_, index) => (
                      <Star key={index} className="w-5 h-5 text-yellow-500" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
