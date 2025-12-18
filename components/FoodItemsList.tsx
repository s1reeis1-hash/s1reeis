import React from 'react';
import { FoodItem } from '../types';

interface FoodItemsListProps {
  items: FoodItem[];
}

const FoodItemsList: React.FC<FoodItemsListProps> = ({ items }) => {
  return (
    <div className="space-y-4">
      <div className="bg-black text-white p-2 transform -skew-x-6 border-l-4 border-red-500 inline-block mb-2">
        <h3 className="text-xl comic-font uppercase tracking-wider px-4 transform skew-x-6">Ингредиенты</h3>
      </div>
      
      <div className="grid gap-4">
        {items.map((item, index) => (
          <div key={index} className="comic-box rounded-lg p-0 flex flex-col sm:flex-row overflow-hidden group hover:-translate-y-1 transition-transform">
            
            {/* Left/Top Accent */}
            <div className={`h-2 sm:h-auto sm:w-3 ${index % 2 === 0 ? 'bg-red-500' : 'bg-blue-500'}`}></div>

            <div className="p-4 flex-1 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 border-2 border-black rounded-full flex items-center justify-center text-2xl shadow-[2px_2px_0px_black]">
                        {item.emoji || '🕸️'}
                    </div>
                    <div>
                        <h4 className="text-xl comic-font text-slate-900 leading-none mb-1">{item.name}</h4>
                        <span className="bg-yellow-300 text-black text-xs font-bold px-2 py-0.5 border border-black inline-block transform -rotate-2">
                            {item.weight_g} г
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="flex flex-col items-center">
                         <span className="text-xs font-bold text-slate-400 uppercase">Белок</span>
                         <span className="font-black text-lg">{item.protein}</span>
                    </div>
                    <div className="flex flex-col items-center">
                         <span className="text-xs font-bold text-slate-400 uppercase">Жир</span>
                         <span className="font-black text-lg">{item.fat}</span>
                    </div>
                    <div className="flex flex-col items-center">
                         <span className="text-xs font-bold text-slate-400 uppercase">Угл</span>
                         <span className="font-black text-lg">{item.carbs}</span>
                    </div>
                    
                    <div className="ml-2 bg-slate-900 text-white p-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,0.5)] min-w-[80px] text-center">
                        <span className="block text-xl comic-font leading-none">{item.calories}</span>
                        <span className="text-[10px] uppercase font-bold text-slate-300">ккал</span>
                    </div>
                </div>
            </div>
            
            {item.description && (
                <div className="bg-yellow-50 p-3 border-t-2 border-black text-sm italic font-medium text-slate-700 sm:max-w-xs border-l-2 sm:border-l-2 sm:border-t-0 border-dashed sm:border-solid">
                    "{item.description}"
                </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodItemsList;