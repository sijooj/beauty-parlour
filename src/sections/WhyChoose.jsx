 import React from 'react'
 import whyimg from '../assets/images/why3.jpg'
 import { FaAngleDoubleRight } from 'react-icons/fa'

 const WhyChoose = () => {

   return (
     <section id='about' className='w-full md:px-20 px-10 md:py-20 py-10 flex flex-col md:flex-row justify-center items-center gap-20 bg-cover bg-center' style={{ backgroundImage : `url(${whyimg})` }}>
      <div className='flex flex-col justify-center items-center gap-10 bg-white p-10 rounded-xl md:w-[40%]'>
      <h1 className='text-gray-500 text-4xl font-bold'>Working Hours</h1>
      <div className='flex flex-col justify-center items-center gap-4'>
          <p className='text-xl text-black font-lg'>SUNDAY 10AM to 8PM</p>
          <p className='text-xl text-black font-lg'>MONDAY 10AM to 8PM</p>
          <p className='text-xl text-black font-lg'>TUESDAY 10AM to 8PM</p>
          <p className='text-xl text-black font-lg'>WEDNESDAY 10AM to 8PM</p>
          <p className='text-xl text-black font-lg'>THURSDAY 10AM to 8PM</p>
          <p className='text-xl text-black font-lg'>FRIDAY 10AM to 8PM</p>
          <p className='text-xl text-black font-lg'>SATURDAY 10AM to 8PM</p>
      </div>
      <button className='px-10 py-4 rounded-xl border-2 border-black text-black font-semibold text-lg hover:bg-black hover:text-white mt-6'>Book Online</button>
      </div>

      <div className='md:w-[40%] w-full flex flex-col justify-center items-start gap-6 h-fit'>
      <h1 className='text-6xl text-white font-bold text-center'>Why Choose Us</h1>
      <p className='text-2xl font-semibold text-white md:text-start text-center'>We provide clean services, trained staff, quality products, and a comfortable space for regular beauty care.</p>
      <div id='icon-list' className='flex flex-col justify-center items-start gap-4'>
        <div id='icon-box' className='flex justify-center items-center gap-3'>
          <FaAngleDoubleRight className='text-white size-6' />
          <h1 className='text-xl text-white font-semibold'>Always BeautyCare With Love</h1>
        </div>
        <div id='icon-box' className='flex justify-center items-center gap-3'>
          <FaAngleDoubleRight className='text-white size-6' />
          <h1 className='text-xl text-white font-semibold'>ExpertTouch For Every Client</h1>
        </div>
        <div id='icon-box' className='flex justify-center items-center gap-3'>
          <FaAngleDoubleRight className='text-white size-6' />
          <h1 className='text-xl text-white font-semibold'>Relax Refresh Renew With Us</h1>
        </div>
        <div id='icon-box' className='flex justify-center items-center gap-3'>
          <FaAngleDoubleRight className='text-white size-6' />
          <h1 className='text-xl text-white font-semibold'>LuxuryCare Designed For You</h1>
        </div>
        <div id='icon-box' className='flex justify-center items-center gap-3'>
          <FaAngleDoubleRight className='text-white size-6' />
          <h1 className='text-xl text-white font-semibold'>YourBeauty Our Expert Care!</h1>
        </div>
      </div>
    </div>
     </section>
   )
 }
 
 export default WhyChoose
 