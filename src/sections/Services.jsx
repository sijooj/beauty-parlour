import React from 'react'
import servicimg from '../assets/images/servicimg.jpg'
import service1 from '../assets/images/ser1.png'
import service2 from '../assets/images/ser2.png'
import service3 from '../assets/images/ser3.png'
import service4 from '../assets/images/ser4.png'

const Services = () => {

  return (
    <section id='services' className='w-full flex flex-col md:px-20 px-10 md:py-20 py-10 justify-center items-center gap-16 bg-gray-900'>
      <div className='flex flex-col justify-center items-center gap-4'>
        <h1 className='text-6xl text-white font-bold text-center'>Beauty Salon Services</h1>
        <p className='text-xl text-slate-200 text-center'>“We style, pamper, and care—your beauty is our passion.”</p>
      </div>

      <div className='w-[90%] grid grid-cols-1 md:grid-cols-2 justify-center items-center gap-6'>
        <div id='image-box'>
          <img src={servicimg} alt="" />
        </div>

        <div className='grid md:grid-cols-2 grid-cols-1 justify-center items-center gap-8'>
          <div className='bg-white px-8 py-12 flex flex-col justify-center items-center gap-4 rounded-xl'>
            <img src={service1} alt="" className='size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer' />
            <h1 className='text-black text-[25px] font-bold'>Hair Care</h1>
          </div>
          <div className='bg-white px-8 py-12 flex flex-col justify-center items-center gap-4 rounded-xl'>
            <img src={service2} alt="" className='size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer' />
            <h1 className='text-black text-[25px] font-bold'>Shaving</h1>
          </div>
          <div className='bg-white px-8 py-12 flex flex-col justify-center items-center gap-4 rounded-xl'>
            <img src={service3} alt="" className='size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer' />
            <h1 className='text-black text-[25px] font-bold'>Beard Trim</h1>
          </div>
          <div className='bg-white px-8 py-12 flex flex-col justify-center items-center gap-4 rounded-xl'>
            <img src={service4} alt="" className='size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer' />
            <h1 className='text-black text-[25px] font-bold'>Kids Hair Cut</h1>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
