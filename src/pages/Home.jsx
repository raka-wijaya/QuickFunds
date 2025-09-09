import React from 'react'
import Image from '../assets/Home/illustartion.png'
import OurServices from './Services'
import HowItWorks from './HowItWorks'
import AboutUs from './About'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate();

    const handleGetClick = () => {
      navigate('/get-started');
    };

  return (
    <>
    <div id='home' className='container mx-auto py-20 px-4 md:py-20 md:px-24'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-10 md:gap-0'>
            <div className='flex flex-col gap-5 w-full md:w-1/2 lg:w-1/3'>
                <h1 className='text-[#2A6877] font-bold text-3xl md:text-4xl'>Quick and Easy Loans for Your Financial Needs.</h1>
                <p className='text-[#424545] text-base md:text-lg'>Our loan services offer a hassle-free and streamlined borrowing experience, providing you with the funds you need in a timely manner to meet your financial requirements.</p>
                <button onClick={handleGetClick} className='border-2 hover:bg-black hover:text-white transition-colors duration-300 border-black w-28 h-12 flex items-center justify-center py-5 px-3 rounded-full'>Get Started</button>
            </div>
            <div className='w-full md:w-1/2 flex justify-center'>
            <img src={Image} alt="" className='max-w-full h-auto hidden md:flex'/>
            </div>
        </div>
    </div>
    <OurServices/>
    <HowItWorks/>
    <AboutUs/>
    <Footer/>
    </>
  )
}

export default Home