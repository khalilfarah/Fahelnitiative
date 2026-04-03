import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';

export default function Contact() {
 

  const contactMethods = [
    {
      icon:  faPhone,
      label: 'اتصال',
      value: '+963 934 350 412',
      href: 'tel:+963934350412',
      color: 'bg-green-500',
    },
    {
      icon:  faWhatsapp,
      label: 'واتساب',
      value: '+963 998 637 326',
      href: 'https://wa.me/+963998637326',
      color: 'bg-green-500',
    },
    {
      icon:  faFacebook,
      label: 'فيسبوك',
      value: 'مبادرة شباب فاحل',
      href: 'https://www.facebook.com/fahel.y.i',
      color: 'bg-blue-500',
    },
    {
      icon: faInstagram,
      label: 'إنستغرام',
      value: 'Fahel Youth Initiative |مبادرة شباب فاحل',
      href: 'https://www.instagram.com/fahel.y.i?igsh=eG1nNTE2andczhv',
      color: 'bg-amber-500',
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
          <h2 className="text-3xl md:text-5xl font-bold py-3 text-center">
            تواصل معنا
          </h2>
          <div className=" mx-auto w-3/4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8  "></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 ">
            {/* طرق التواصل */}
            <div>
              <h3 className="text-xl font-bold mb-6" dir="rtl">
                طرق التواصل
              </h3>
              <div className="space-y-4  ">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={index}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 group"
                  >
                       <div
                      className={`${method.color} p-2 rounded-full group-hover:scale-110 transition-transform px-2`}
                    >
                    
                      <FontAwesomeIcon icon={method.icon} size="lg" className="w-2 h-2 text-white " />
                    </div>
                    <div>
                      <p className="font-bold " dir="rtl">{method.label}</p>
                      <p className="text-gray-300" >{method.value}</p>
                    </div>
                 
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
