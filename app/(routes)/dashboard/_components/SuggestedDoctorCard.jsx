// 🟢 Required at top (since your file was cut)
import React from "react";

// 🔧 If using JavaScript (not TypeScript), you don't need to define prop types with `type`, but can add PropTypes optionally

function SuggestedDoctorCard({ doctorAgent, setSelectedDoctor, selectedDoctor }) {
  return (
    <div
      className={`flex flex-col items-center
        border rounded-2xl shadow-md
        hover:border-blue-500 cursor-pointer
        ${selectedDoctor?.id === doctorAgent?.id ? 'border-blue-500' : ''}`}
      onClick={() => setSelectedDoctor(doctorAgent)}
    >
      <img
        src={doctorAgent?.image}
        alt={doctorAgent?.specialist}
        width={70}
        height={70}
        className='w-[50px] h-[50px] rounded-4xl object-cover'
      />

      <h2 className='font-bold text-sm text-center'>{doctorAgent?.specialist}</h2>
      <p className='text-xs text-center line-clamp-2'>{doctorAgent?.description}</p>
    </div>
  );
}

export default SuggestedDoctorCard;
