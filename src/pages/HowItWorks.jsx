import React from 'react';
import illustration1 from '../assets/How/image 5.png';
import illustration2 from '../assets/How/Left_hand.png';
import illustration3 from '../assets/How/Card.png';
import illustration4 from '../assets/How/Speech_bubble.png';

const HowItWorks = () => {
  return (
    <div id="how-we-work?" className="container mx-auto py-10 px-4 md:py-20 md:px-24 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-[#2A6877] mb-2">How we works ?</h2>
      <p className="text-gray-600 mb-10">This is a process, how you can get loan for yourself.</p>
      <div className="flex flex-col md:flex-row items-center justify-between my-12 md:my-20">
        <div className="w-full md:w-1/2 flex justify-center md:justify-end mb-6 md:mb-0">
          <img src={illustration1} alt="Ilustrasi Aplikasi" className="max-w-full h-auto" />
        </div>
        <div className="w-full md:w-1/2 md:text-left md:pl-10">
          <span className="text-4xl md:text-5xl font-bold text-gray-200">01</span>
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mt-2">Application</h3>
          <p className="text-gray-600 mt-2">
            The borrower submits a loan application to the bank, either in person, online, or through other channels. The application includes personal and financial information, such as income, employment history, credit score, and the purpose of the loan.
          </p>
        </div>
      </div>


      <div className="flex flex-col md:flex-row-reverse items-center justify-between my-12 md:my-20">
        <div className="w-full md:w-1/2 flex justify-center md:justify-start mb-6 md:mb-0">
          <img src={illustration2} alt="Ilustrasi Dokumentasi" className="max-w-full h-auto" />
        </div>
        <div className="w-full md:w-1/2 md:text-right md:pr-10">
          <span className="text-4xl md:text-5xl font-bold text-gray-200">02</span>
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mt-2">Documentation and Verification</h3>
          <p className="text-gray-600 mt-2">
            The bank requests supporting documents from the borrower, such as identification, proof of income statements, bank statements, and collateral details (if applicable). The bank verifies the information provided to assess the borrower’s creditworthiness and eligibility for the loan.
          </p>
        </div>
      </div>


      <div className="flex flex-col md:flex-row items-center justify-between my-12 md:my-20">
        <div className="w-full md:w-1/2 flex justify-center md:justify-end mb-6 md:mb-0">
          <img src={illustration3} alt="Ilustrasi Penilaian Kredit" className="max-w-full h-auto" />
        </div>
        <div className="w-full md:w-1/2 md:text-left md:pl-10">
          <span className="text-4xl md:text-5xl font-bold text-gray-200">03</span>
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mt-2">Credit Assessment</h3>
          <p className="text-gray-600 mt-2">
            The bank conducts a credit assessment to evaluate the borrower's creditworthiness and ability to repay the loan. This process involves analyzing the borrower's credit history, income stability, debt-to-income ratio, and other factors.
          </p>
        </div>
      </div>


      <div className="flex flex-col md:flex-row-reverse items-center justify-between my-12 md:my-20">
        <div className="w-full md:w-1/2 flex justify-center md:justify-start mb-6 md:mb-0">
          <img src={illustration4} alt="Ilustrasi Persetujuan Pinjaman" className="max-w-full h-auto" />
        </div>
        <div className="w-full md:w-1/2 md:text-right md:pr-10">
          <span className="text-4xl md:text-5xl font-bold text-gray-200">04</span>
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mt-2">Loan Approval</h3>
          <p className="text-gray-600 mt-2">
            If the borrower meets the bank's lending criteria and passes the credit assessment, the loan is approved. The bank generates a final loan agreement, interest rate, repayment term, and any associated fees.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
