import React from 'react'

const Pricing = () => {

  return (
    <section id='pricing' className='w-full md:px-20 px-10 md:py-20 py-10 flex flex-col justify-center items-center gap-24'>
      <h1 className='text-6xl font-bold text-black text-center'>Our Pricing</h1>
      <div className='grid md:grid-cols-2 grid-cols-1 justify-center items-center gap-20 w-[85%]'>
      <div className='flex justify-between items-center gap-6 border-b-2 border-gray-300 pb-10'>
        <h1 className='text-3xl text-gray-900 font-bold'>Haircut (Women)</h1>
        <h1 className='text-gray-400 text-4xl font-bold'>AED 120</h1>
      </div>
      <div className='flex justify-between items-center gap-6 border-b-2 border-gray-300 pb-10'>
        <h1 className='text-3xl text-gray-900 font-bold'>Haircut (Men)</h1>
        <h1 className='text-gray-400 text-4xl font-bold'>AED 80</h1>
      </div>
      <div className='flex justify-between items-center gap-6 border-b-2 border-gray-300 pb-10'>
        <h1 className='text-3xl text-gray-900 font-bold'>Hair Coloring</h1>
        <h1 className='text-gray-400 text-4xl font-bold'>AED 250</h1>
      </div>
      <div className='flex justify-between items-center gap-6 border-b-2 border-gray-300 pb-10'>
        <h1 className='text-3xl text-gray-900 font-bold'>Facial Treatment</h1>
        <h1 className='text-gray-400 text-4xl font-bold'>AED 180</h1>
      </div>
      <div className='flex justify-between items-center gap-6 border-b-2 border-gray-300 pb-10'>
        <h1 className='text-3xl text-gray-900 font-bold'>Manicure & Pedicure</h1>
        <h1 className='text-gray-400 text-4xl font-bold'>AED 150</h1>
      </div>
      <div className='flex justify-between items-center gap-6 border-b-2 border-gray-300 pb-10'>
        <h1 className='text-3xl text-gray-900 font-bold'>Eyebrow Threading</h1>
        <h1 className='text-gray-400 text-4xl font-bold'>AED 50</h1>
      </div>
      <div className='flex justify-between items-center gap-6 border-b-2 border-gray-300 pb-10'>
        <h1 className='text-3xl text-gray-900 font-bold'>Waxing (Full Body)</h1>
        <h1 className='text-gray-400 text-4xl font-bold'>AED 200</h1>
      </div>
      <div className='flex justify-between items-center gap-6 border-b-2 border-gray-300 pb-10'>
        <h1 className='text-3xl text-gray-900 font-bold'>Bridal Makeup</h1>
        <h1 className='text-gray-400 text-4xl font-bold'>AED 500</h1>
      </div>
      </div>
    </section>
  )
}

export default Pricing
