import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 py-6 ">
     
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-400 text-sm">
          
          <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text font-semibold">
          © {' '} مبادرة شباب فاحل {currentYear}  | 
          </span>
           {' '} جميع الحقوق محفوظة   
        </p>
      </div> 
    </footer>
  );
}