import React from 'react'
import contactimg from '../assets/images/contactimg.jpg'

const Contact = () => {

  return (
    <section id='contact' className='w-full h-fit grid grid-cols-1 lg:grid-cols-2 justify-center items-start'>
      <div className='w-full bg-cover bg-center h-[700px]' style={{ backgroundImage: `url(${contactimg})` }}>
      </div>

      <div id='form-box' className='bg-gray-900 p-16 flex flex-col justify-center items-center gap-12 w-full h-[700px]'>
        <h1 className='text-white text-6xl font-bold text-center'>Contact Us</h1>
        <div id='form' className='w-full flex flex-col justify-center items-center gap-4'>
          <input type="text" placeholder='Enter your full name' className='w-full p-3 text-black font-semibold' />
          <input type="email" placeholder='Enter your email' className='w-full p-3 text-black font-semibold' />
          <textarea name="" id="" cols="30" rows="5" placeholder='Enter your message here..' className='w-full p-3'></textarea>
          <input type="submit" value='SUBMIT' className='bg-gray-500 hover:bg-[#92843b] cursor:pointer w-full font-semibold text-lg text-black p-3' />
        </div>
      </div>
    </section>
  )
}

export default Contact
