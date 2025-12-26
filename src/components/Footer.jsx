import React from 'react'
import { FaFacebook } from 'react-icons/fa6'
import { FaYoutube } from 'react-icons/fa6'
import { FaInstagram } from 'react-icons/fa6'
import { FaTwitter } from 'react-icons/fa6'

const Footer = () => {
  return (
    <>
      <section className='bg-slate-200 w-full md:px-20 px-10 md:py-20 py-10 flex flex-col justify-center items-center gap-6 border-[20px] border-[#a39446]'>
        <h1 className='text-black font-bold text-5xl'>Beauty <span className='italic text-yellow-800'>Parlour</span></h1>
        <p className='text-lg text-center font-semibold text-slate-600'>“We style, pamper, and care—your beauty is our passion.”</p>
        <div id='icons' className='flex justify-center items-center gap-4'>
          <div id='icon-box' className='bg-[#a39446] p-4 rounded-full cursor-pointer hover:bg-black hover:text-white'>
            <FaFacebook className='size-7 fill-white' />
          </div>
          <div id='icon-box' className='bg-[#a39446] p-4 rounded-full cursor-pointer hover:bg-black hover:text-white'>
            <FaYoutube className='size-7 fill-white' />
          </div>
          <div id='icon-box' className='bg-[#a39446] p-4 rounded-full cursor-pointer hover:bg-black hover:text-white'>
            <FaInstagram className='size-7 fill-white' />
          </div>
          <div id='icon-box' className='bg-[#a39446] p-4 rounded-full cursor-pointer hover:bg-black hover:text-white'>
            <FaTwitter className='size-7 fill-white' />
          </div>
        </div>
      </section>
    </>
  )
}

export default Footer
