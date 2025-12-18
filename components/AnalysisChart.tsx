import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { NutritionAnalysis } from '../types';

interface AnalysisChartProps {
  data: NutritionAnalysis;
}

const COLORS = {
  protein: '#ef4444', // Spidey Red
  fat: '#1e293b',     // Venom Black/Dark Slate
  carbs: '#3b82f6'    // Spidey Blue
};

const AnalysisChart: React.FC<AnalysisChartProps> = ({ data }) => {
  const chartData = [
    { name: 'Белки', value: data.total_protein, color: COLORS.protein },
    { name: 'Жиры', value: data.total_fat, color: COLORS.fat },
    { name: 'Углеводы', value: data.total_carbs, color: COLORS.carbs },
  ];

  const totalGrams = data.total_protein + data.total_fat + data.total_carbs;
  const getPercent = (val: number) => totalGrams > 0 ? Math.round((val / totalGrams) * 100) : 0;

  return (
    <div className="comic-box rounded-xl p-6 relative overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-blue-500 to-red-500"></div>
      
      <h3 className="text-2xl mb-6 comic-font text-center uppercase transform -rotate-1">Макро-Состав</h3>

      <div className="flex flex-col md:flex-row items-center gap-8">
        
        {/* Donut Chart */}
        <div className="relative w-48 h-48 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
                stroke="black"
                strokeWidth={2}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => `${value.toFixed(1)} г`}
                contentStyle={{ 
                    border: '2px solid black',
                    boxShadow: '4px 4px 0px black',
                    fontWeight: 'bold',
                    fontFamily: 'Bangers, cursive',
                    letterSpacing: '1px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-4xl comic-font text-slate-900 leading-none">{data.total_calories}</span>
            <span className="text-sm font-bold bg-black text-white px-2 py-0.5 transform rotate-2">ККАЛ</span>
          </div>
        </div>

        {/* Bars */}
        <div className="flex-1 w-full space-y-5">
            
            {/* Protein */}
            <div className="relative">
                <div className="flex justify-between text-sm font-bold uppercase mb-1">
                    <span className="text-red-600">Белки (Сила)</span>
                    <span>{data.total_protein}г</span>
                </div>
                <div className="h-4 w-full bg-slate-200 border-2 border-black rounded-full overflow-hidden">
                    <div className="h-full bg-red-500" style={{ width: `${getPercent(data.total_protein)}%` }}></div>
                </div>
            </div>

            {/* Fat */}
            <div className="relative">
                <div className="flex justify-between text-sm font-bold uppercase mb-1">
                    <span className="text-slate-700">Жиры (Энергия)</span>
                    <span>{data.total_fat}г</span>
                </div>
                <div className="h-4 w-full bg-slate-200 border-2 border-black rounded-full overflow-hidden">
                    <div className="h-full bg-slate-800" style={{ width: `${getPercent(data.total_fat)}%` }}></div>
                </div>
            </div>

            {/* Carbs */}
            <div className="relative">
                <div className="flex justify-between text-sm font-bold uppercase mb-1">
                    <span className="text-blue-600">Углеводы (Топливо)</span>
                    <span>{data.total_carbs}г</span>
                </div>
                <div className="h-4 w-full bg-slate-200 border-2 border-black rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${getPercent(data.total_carbs)}%` }}></div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default AnalysisChart;