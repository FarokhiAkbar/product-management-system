import React from 'react';

const StatsCard = ({ title, value, icon: Icon, trend, trendUp }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80 transition-all duration-300 group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900 tracking-tight group-hover:text-primary-600 transition-colors">{value}</h3>
        </div>
        <div className="p-3.5 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl text-primary-600 group-hover:from-primary-500 group-hover:to-primary-600 group-hover:text-white transition-all duration-300 shadow-sm">
          <Icon size={24} />
        </div>
      </div>
      {trend && (
        <p
          className={`mt-4 text-sm font-medium ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}
        >
          {trendUp ? '↑' : '↓'} {trend}
        </p>
      )}
    </div>
  );
};

export default StatsCard;
