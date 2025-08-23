import React from 'react';

const StatCard = ({ stat, label, gradient }) => {
  return (
    <div className={`flex flex-col items-center justify-center p-6 sm:p-8 md:p-10 text-black rounded-none ${gradient}`}>
      <p className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-light font-helvetica leading-none">{stat}</p>
      <p className="mt-2 text-base sm:text-lg md:text-xl lg:text-[20px] font-normal font-palatino text-right ">{label}</p>
    </div>
  );
};

const StatSection = () => {
  const stats = [
    { stat: '280+', label: 'Initiatives', gradient: 'bg-[radial-gradient(100%_100%_at_0%_0%,#FFEDD1_70%,#FFD38C_100%)]' },
    { stat: '£2M+', label: 'Raised', gradient: 'bg-[radial-gradient(100%_100%_at_0%_0%,rgba(8,142,86,0.08)_70%,rgba(8,142,86,0.32)_100%)]' },
    { stat: '1900+', label: 'Number of Donors', gradient: 'bg-[radial-gradient(100%_100%_at_0%_0%,#FFEDD1_70%,#FFD38C_100%)]' },
    { stat: '4000+', label: 'Donations', gradient: 'bg-[radial-gradient(100%_100%_at_0%_0%,rgba(8,142,86,0.08)_70%,rgba(8,142,86,0.32)_100%)]' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 mb-[100px] w-full">
      {stats.map((item, index) => (
        <StatCard key={index} stat={item.stat} label={item.label} gradient={item.gradient} />
      ))}
    </div>
  );
};

export default StatSection;