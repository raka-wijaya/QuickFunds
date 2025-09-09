import React, { useState } from 'react';
import illustration from '../assets/About/Table.png';

const AboutUs = () => {
  const [errorMessage, setErrorMessage] = useState('');


  const handleSubmit = (e) => {

    e.preventDefault();

    // Set the error message to display to the user.
    setErrorMessage('Maaf, server sedang down.');
  };
  return (
    <div id="about" className="container mx-auto py-10 px-4 md:py-20 md:px-24">
      <h2 className="text-3xl md:text-4xl font-bold text-[#2A6877] mb-10 text-center md:text-left">About us</h2>
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 md:gap-20">
        <div className="flex flex-col items-center md:items-start w-full md:w-1/2">
          <img src={illustration} alt="Ilustrasi About Us" className="mb-6 max-w-full h-auto"/>
          <p className="text-[#424545] text-lg text-center md:text-left">
            QuickFunds - Your trusted financial partner for loans. Quick approvals, competitive rates, and personalized solutions to meet your unique needs. Empowering you to achieve your financial goals. Apply online today!
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-200 w-full md:w-1/2">
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label htmlFor="name" className="text-gray-600 mb-1 text-sm">Your Name</label>
              <input 
                type="text" 
                id="name" 
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2A6877]" 
                required 
              />
            </div>
            
            <div className="flex flex-col">
              <label htmlFor="phone" className="text-gray-600 mb-1 text-sm">Phone number</label>
              <input 
                type="tel" 
                id="phone" 
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2A6877]" 
                required // Atribut 'required' ditambahkan di sini
              />
            </div>
            
            <div className="flex flex-col">
              <label htmlFor="email" className="text-gray-600 mb-1 text-sm">Email address</label>
              <input 
                type="email" 
                id="email" 
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2A6877]" 
                required // Atribut 'required' ditambahkan di sini
              />
            </div>

            {errorMessage && (
              <div className="text-red-500 text-sm mt-2">{errorMessage}</div>
            )}
            
            <button type="submit" className="bg-[#2A6877] text-white py-3 px-8 rounded-full mt-4 hover:bg-[#20515e] transition-colors">
              SEND
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;