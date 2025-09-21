import React from 'react';
import { useState } from 'react';


import { FaHeart } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";
import { FaRegUserCircle } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
import { NavLink } from 'react-router';


function Header() {

    const [isOpen, setisOpen] = useState(false);
    const toggel = ()=>{setisOpen(!isOpen)
      console.log("toggle")
    };
    return (
      <>
          <header className='sticky  top-0 left-0 py-2 overflow-x-hidden bg-blue-500 z-100 '>
            <div className='flex justify-around space-y-1 m-auto   text-base text-white'>
              <h1 className='text-white font-extrabold md:text-xl'>ShopEase</h1>
              <nav className='hidden md:flex  justify-center items-center space-x-6 font-sans font-semibold *:rounded-full *:px-2 *:hover:bg-blue-300 *:cursor-pointer *:bg-transparent *:transition'>
              <NavLink to='/' >Home</NavLink>
              <NavLink to='/about'>About</NavLink>
              <NavLink to='/shop'>Shop</NavLink>
              <NavLink to='/contact'>Contact</NavLink>
              </nav>
              <div className='flex items-center space-x-6 *:cursor-pointer'>
              <input type='text' className='hidden bg-amber-50'/>
              <button title='wistlist' className='text-red-500 '> <FaHeart /> </button>
              <button title='card' className='relative '><FaCartPlus />
              <span className='absolute -top-3 -right-1 text-red-500 text-sm font-bold'>2</span>
              </button>
              <button title='User' ><FaRegUserCircle /></button>
              <button title='Menu' onClick={toggel} className='md:hidden'>
                  {isOpen ? <ImCross /> : <GiHamburgerMenu />}
              </button>
              </div>

            
            </div>
           
          </header>
           { isOpen &&
            (
            <div className="flex w-full h-100vh absolute flex-col overflow-hidden justify-center items-center space-x-1 bg-blue-500 
            ">
              <ul className='w-[40%] *:m-1 text-center  *:hover:bg-blue-300  *:hover:border-amber-50 *:rounded-full *:transition *:duration-50'>
                  <li className=""><NavLink to='/' onClick={() => setIsOpen(false)} >Home</NavLink></li>
                  <li><NavLink to='/about' onClick={() => setIsOpen(false)}>About</NavLink></li>
                  <li><NavLink to='/shop' onClick={() => setIsOpen(false)}>Shop</NavLink></li>
                  <li><NavLink to='/contact' onClick={() => setIsOpen(false)}>Contact</NavLink></li>
              </ul>
            </div>
            )
          }
          </>
    );
}

export default Header;