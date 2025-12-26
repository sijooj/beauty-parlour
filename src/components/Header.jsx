import React, { useState } from 'react'
import { Link } from 'react-scroll'
import { FaXmark, FaBars } from 'react-icons/fa6'

const Header = () => {

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false);
  }

  const navItems = [
    { link: 'Home', path: 'home'},
    { link: 'About', path: 'about'},
    { link: 'Pricing', path: 'pricing'},
    { link: 'Services', path: 'services'},
    { link: 'Contact', path: 'contact'},
  ]

  return (

    <nav className='flex justify-between items-center gap-4 bg-black lg:px-10 px-4 py-6 sticky top-0 z-30 border-[8px] border-[#a39446]'>
      <div id='logo'>
        <h1 className='text-white font-bold text-5xl'>Beauty <span className='italic text-yellow-800'>Parlour</span></h1>
      </div>

      <ul className='lg:flex justify-center items-center gap-6 hidden'>
          {navItems.map(({ link, path }) => (
            <Link key={path} className='text-white uppercase font-semibold cursor-pointer p-3 rounded-lg hover:bg-yellow-200 hover:text-black' to={path} spy={true} offset={-100} smooth={true}>{link}
            </Link>
          ))}
      </ul>


      <div className='flex justify-center items-center lg:hidden' onClick={toggleMenu}>
          <div>
            {isMenuOpen ? <FaXmark className='text-white text-2xl cursor-pointer' /> : <FaBars className='text-white text-2xl cursor-pointer' />}
          </div>
      </div>

      <div className={`${isMenuOpen ? 'flex' : 'hidden'} w-full h-fit bg-slate-800 p-4 absolute top-[80px] left-0`}>
          <ul className='flex flex-col justify-center items-center gap-2 w-full'>
            {navItems.map(({ link, path }) => (
              <Link key={path} className='text-white uppercase font-semibold cursor-pointer p-3 rounded-lg hover:bg-gray-300 hover:text-black w-full text-center' to={path} spy={true} offset={-100} smooth={true} >{link}</Link>
            ))}
          </ul>
      </div>
    </nav>
  )
}

export default Header
