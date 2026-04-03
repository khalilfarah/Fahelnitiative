import React, { useState } from 'react';

import { Palette, X } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export default function ColorPalette() {
  const { changeTheme, currentTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const colorOptions = [
    { name: 'darkBlue', label: 'أزرق نيلي غامق', class: 'bg-[#0a1a2f]' },
    { name: 'amber', label: 'عنبر ذهبي', class: 'bg-[#451a03]' },
    { name: 'purple', label: 'بنفسجي', class: 'bg-[#4a2b7a]' },
    { name: 'teal', label: 'فيروزي', class: 'bg-[#0f766e]' },
    { name: 'pink', label: 'زهري', class: 'bg-[#be185d]' },
    
   
  ]; 

  return (
    <div className="fixed bottom-24 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600  shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
      >
        <Palette className="w-6 h-6 text-gray-200 cursor-pointer" />
      </button>
      
      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white rounded-xl shadow-xl p-3 w-48">
          <div className="flex justify-between items-center mb-2">
           
            <button onClick={() => setIsOpen(false)}>
              <X className="w-4 h-4 text-gray-500" />
            </button>
            <h4 className="text-md font-extrabold text-gray-700">اختر اللون</h4>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {colorOptions.map((color) => (
              <button
                key={color.name}
                onClick={() => {
                  changeTheme(color.name);
                  setIsOpen(false);
                }}
                className={`w-8 h-8 rounded-full ${color.class} hover:scale-110 transition-transform shadow-md cursor-pointer`}
                title={color.label}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}