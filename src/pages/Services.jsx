import React from 'react';
import Image from '../assets/Servicesimg/Vector.png'
import Image1 from '../assets/Servicesimg/Group 5.png'
import Image2 from '../assets/Servicesimg/Group 6.png'
import { useNavigate } from 'react-router-dom'


const OurServices = () => {
    const navigate = useNavigate();

    const handleApplyClick = () => {
        navigate('/apply-now');
    };

    const handleViewMoreClick = () => {
        navigate('/view-more');
    };
  return (
    <div id="services" className="container mx-auto py-10 px-4 md:py-20 md:px-24 text-center">
      <h2 className="text-[#2A6877] font-bold text-3xl md:text-4xl mb-10">Our Services</h2>
      <div className="flex flex-col md:flex-row justify-center items-center gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200 flex flex-col items-center max-w-sm w-full">
            <img src={Image} alt="" className="w-16 h-16 mb-4"/>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Personal loan</h3>
          <p className="text-gray-600 text-sm mb-4">Personal loans provide borrowers with flexibility in how they use the funds.</p>
          <button onClick={handleApplyClick} className="border border-[#2A6877] text-[#2A6877] py-2 px-6 rounded-full hover:bg-[#2A6877] hover:text-white transition-colors">
            Apply now
          </button>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200 flex flex-col items-center max-w-sm w-full">
            <img src={Image1} alt="" className="w-16 h-16 mb-4"/>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Business loan</h3>
          <p className="text-gray-600 text-sm mb-4">Business Loan Services provide financial assistance to businesses for various purposes..</p>
          <button onClick={handleApplyClick} className="border border-[#2A6877] text-[#2A6877] py-2 px-6 rounded-full hover:bg-[#2A6877] hover:text-white transition-colors">
            Apply now
          </button>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200 flex flex-col items-center max-w-sm w-full">
            <img src={Image2} alt="" className="w-16 h-16 mb-4"/>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Auto loan</h3>
          <p className="text-gray-600 text-sm mb-4">Auto Loan Services provide financing options for individuals businesses to purchase a vehicle.</p>
          <button onClick={handleApplyClick} className="border border-[#2A6877] text-[#2A6877] py-2 px-6 rounded-full hover:bg-[#2A6877] hover:text-white transition-colors">
            Apply now
          </button>
        </div>
      </div>

      <button onClick={handleViewMoreClick} className="bg-[#2A6877] text-white py-3 px-8 rounded-full mt-10 hover:bg-[#20515e] transition-colors">
        View more
      </button>
    </div>
  );
};

export default OurServices;
