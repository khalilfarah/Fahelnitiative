import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Activity, Heart ,Leaf } from 'lucide-react';

export default function Services() {
  const sections = [
    {
      icon: GraduationCap,
      title: "القسم التعليمي",
      description: "دعم طلاب الصفوف الانتقالية وطلاب شهادتي التعليم الإعدادي والتعليم الثانوي في المواد الأساسية المهمة في المنهاج",
      color: "bg-blue-500",
      items: ["الفيزياء والكيمياء","الفلسفة","اللغة الفرنسية","الرياضيات", "العلوم", "اللغة العربية", "اللغة الإنجليزية","وغيرها"]
    },
    {
      icon: Code,
      title: "القسم التقني",
      description: "كورسات في المهارات البرمجية والتقنية الحديثة",
      color: "bg-purple-500",
      items: ["تطوير مواقع الويب", "تطوير تطبيقات الجوال", "لغات البرمجة", " Office برامج ", "التصميم", "الأوردينو", "الشبكات","نظم التشغيل","وغيرها"]
    },
    {
      icon: Activity,
      title: "قسم الأنشطة",
      description: "أنشطة متنوعة لتنمية المهارات الإبداعية واللغوية والفنية",
      color: "bg-green-500",
      items: ["التصوير والمونتاج", "اللغات الأجنبية", "التمثيل", "الإضاءة والألوان","التعليق الصوتي","إدارة وسائل التواصل الإجتماعي","وغيرها"]
    },
    {
      icon: Heart,
      title: "قسم الأطفال",
      description: "برامج مخصصة لتنمية مهارات الأطفال",
      color: "bg-pink-500",
      items: ["تعليم العزف", "الشطرنج", "الكاراتيه", "معالجة النطق ", "الحساب الذهني","الألغاز العلمية","وغيرها"]
    },
    {
      icon: Leaf,
      title: "قسم خدمي",
      description: "القيام بأعمال خدمية محلية بيئية ضمن القرية",
      color: "bg-amber-500",
      items: ["أعمال تنظيف","حملات توعية","توزيع سلل غذائية","وغيرها"]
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
          <h2 className="text-3xl md:text-5xl font-bold py-3 text-center">أقسامنا</h2>
          <div className=" mx-auto w-3/4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8  "></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8"  dir="rtl">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
              >
                <div className={`absolute top-0 right-0 w-2 h-full ${section.color}`}></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mx-auto">
                  
                  <h3 className="text-lg md:text-2xl font-bold mb-2 ">{section.title}</h3>
                  <section.icon className={` w-12 h-12  mb-4 ${section.color} text-white p-2 rounded-lg`} />
                  </div>
                  <p className="text-gray-300 mb-4 " dir="rtl">{section.description}</p>
                  <div className="flex flex-wrap gap-2 " dir="rtl">
                    {section.items.map((item, i) => (
                      <span key={i}   className="px-3 py-1 text-sm rounded-full bg-white/20">
                        {item}
                      </span>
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