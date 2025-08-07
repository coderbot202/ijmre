import React from 'react'
import { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

    const [visible,setVisible] = useState(false);

  return (
    <div>

      <div className='text-center align-items-center py-5 pb-0 font-bold text-2xl text-[#1481BA]'>
        <h1>Advanced Journal Of Dental & Medical Research Excellence</h1>
      </div>


        <div className='flex items-center justify-between py-5 pt-0 font-medium'>
          <img src={assets.logo} alt='Logo' className='w-36' />

          <p>ISSNO: </p>

          <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
            <NavLink to='/' className='flex flex-col items-center gap-1'>
                <p>HOME</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink to='/about' className='flex flex-col items-center gap-1'>
                <p>ABOUT US</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink to='/EditorialBoard' className='flex flex-col items-center gap-1'>
                <p>EDITORIAL BOARD</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink to='/Indexing' className='flex flex-col items-center gap-1'>
                <p>INDEXING</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink to='/Issue' className='flex flex-col items-center gap-1'>
                <p>ISSUE</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink to='/SpecialIssue' className='flex flex-col items-center gap-1'>
                <p>SPECIAL ISSUE</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <NavLink to='/contact' className='flex flex-col items-center gap-1'>
                <p>CONTACT</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
          </ul>

          <div className='flex items-center gap-6'>

            <NavLink to='/callForPapers' className='flex flex-col items-center gap-1'>
                <p className='bg-[#1481BA] text-white rounded' style={{ margin: '0 15px 0 0', padding: '6px 18px' }}>CALL FOR PAPERS</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
            </NavLink>
            <img onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="" />
          </div>

            {/* Sidebar Menu for small screen */}
            <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                        <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
                        <p>Back</p>
                    </div>

                    <NavLink onClick={()=>setVisible(false)} to='/' className='py-2 pl-6 border'>HOME</NavLink>
                    <NavLink onClick={()=>setVisible(false)} to='/about' className='py-2 pl-6 border'>ABOUT US</NavLink>
                    <NavLink onClick={()=>setVisible(false)} to='/EditorialBoard' className='py-2 pl-6 border'>EDITORIAL BOARD</NavLink>
                    <NavLink onClick={()=>setVisible(false)} to='/Indexing' className='py-2 pl-6 border'>INDEXING</NavLink>
                    <NavLink onClick={()=>setVisible(false)} to='/Issue' className='py-2 pl-6 border'>ISSUE</NavLink>
                    <NavLink onClick={()=>setVisible(false)} to='/SpecialIssue' className='py-2 pl-6 border'>SPECIAL ISSUE</NavLink>
                    <NavLink onClick={()=>setVisible(false)} to='/contact' className='py-2 pl-6 border'>CONTACT</NavLink>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Navbar
