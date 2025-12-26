// import React, { useEffect } from 'react'
import heroimg from '../assets/images/hero.jpg'
import { FaLocationDot } from 'react-icons/fa6'
import { MdOutlinePhoneAndroid } from 'react-icons/md'
import { FaHeadphones } from 'react-icons/fa6'
import { MdEmail } from 'react-icons/md'
import sissor from '../assets/images/sissor.png'
import menshair from '../assets/images/menshair.png'
import trimmer from '../assets/images/trimmer.png'
import womenhair from '../assets/images/womenhair.png'

const Hero = () => {

  return (
  <>
    <section id='hero' className='w-full md:px-[120px] px-10 flex flex-col md:flex-row justify-center items-center gap-20'>
    <div id='content-box' className='flex flex-col justify-center items-start gap-10'>
    <h1 className='text-2xl text-black font-semibold'>WELCOME TO</h1>
    <h1 className='text-6xl text-black font-bold'>Beauty Parlour <br />in UAE</h1>
    <p className='text-2xl text-black font-semibold'>A Touch of Nature, A Touch of Beauty</p>
    <div id='icon-list' className='flex flex-col justify-center items-start gap-6'>
      <div id='icon-box' className='flex justify-center items-center gap-3'>
      <FaLocationDot className='text-black size-6' />
      <h1 className='text-xl text-gray-800 font-semibold'>Al Karama Street,
Near Metro Station,
Dubai, UAE</h1>
      </div>
      <div id='icon-box' className='flex justify-center items-center gap-3'>
      <MdOutlinePhoneAndroid className='text-black size-6' />
      <h1 className='text-xl text-gray-800 font-semibold'>+9710000000 / +9710000000</h1>
      </div>
      <div id='icon-box' className='flex justify-center items-center gap-3'>
      <MdEmail className='text-black size-6' />
      <h1 className='text-xl text-gray-800 font-semibold'>beautyparlour@gmail.com</h1>
      </div>
      <div id='icon-box' className='flex justify-center items-center gap-3'>
      <FaHeadphones className='text-black size-6' />
      <h1 className='text-xl text-gray-800 font-semibold'>customer@gmail.com</h1>
      </div>
    </div>

    <button className="px-10 py-4 rounded-xl border-2 border-black text-black font-semibold text-lg
             hover:bg-black hover:text-white transition-all duration-300">
  Book Online</button>
   </div>
   <div id='image-box' className='md:w-[50%] w-full pt-10'>
      <img src={heroimg} alt="" className='rounded-xl w-full md:h-[700px] h-[500px]' />
   </div>
  </section>

  <section className='grid grid-cols-1 md:grid-cols-4 justify-center items-start w-full md:px-[120px px-10 py-10 gap-10'>
    <div className='flex flex-col justify-center items-center gap-4'>
    <img src={sissor} alt="" className='size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer' />
    <h1 className='text-2xl text-black font-semibold'>Regular Haircut</h1>
    <button className='px-10 py-3 bg-black text-white text-md font-semibold rounded-xl hover:bg-yellow-400 hover:text-black cursor-pointer'>More</button>
    </div>
    <div className='flex flex-col justify-center items-center gap-4'>
    <img src={menshair} alt="" className='size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer' />
    <h1 className='text-2xl text-black font-semibold'>Men's Facial</h1>
    <button className='px-10 py-3 bg-black text-white text-md font-semibold rounded-xl hover:bg-yellow-400 hover:text-black cursor-pointer'>More</button>
    </div>
    <div className='flex flex-col justify-center items-center gap-4'>
    <img src={trimmer} alt="" className='size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer' />
    <h1 className='text-2xl text-black font-semibold'>Royal Shave</h1>
    <button className='px-10 py-3 bg-black text-white text-md font-semibold rounded-xl hover:bg-yellow-400 hover:text-black cursor-pointer'>More</button>
    </div>
    <div className='flex flex-col justify-center items-center gap-4'>
    <img src={womenhair} alt="" className='size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer' />
    <h1 className='text-2xl text-black font-semibold'>Women Haircut</h1>
    <button className='px-10 py-3 bg-black text-white text-md font-semibold rounded-xl hover:bg-yellow-400 hover:text-black cursor-pointer'>More</button>
    </div>
    
  </section>
  </>
  )
}

export default Hero
