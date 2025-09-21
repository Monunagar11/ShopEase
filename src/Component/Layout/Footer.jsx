import React from 'react';
import { NavLink } from 'react-router';

import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { IoIosCall } from "react-icons/io";
import { FaAngleRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";


function Footer() {
    return (
            <footer className='max-w-8xl w-full m-auto bg-blue-950'>
                <section className='w-[90%] m-auto py-8 '>
                    <div className='flex flex-col md:flex-row justify-around gap-5 text-white'>
                    {/* footer section 1 app name with some details */}
                    <div className='w-full md:w-1/4 '>
                        <h1 className='py-4 text-2xl font-serif uppercase'>Get In Touch</h1>
                        <p className='py-3'>No dolore ipsum accusam no lorem. Invidunt sed clita kasd clita et et dolor sed dolor. Rebum tempor no vero est magna amet no</p>
                        <p className='py-2'><span className='inline-block mr-2 text-blue-300'><FaLocationDot /></span>123 Street, New York, USA</p>
                        <p className='py-2'><span className='inline-block mr-2 text-blue-300'><MdEmail /></span>info@example.com</p>
                        <p className='py-2'><span className='inline-block mr-2 text-blue-300'><IoIosCall /></span>+012 345 67890</p>
                        
                    </div>

                    {/* Footer section 2 with menu */}
                    <div className='w-full md:w-1/4 '>
                        <h1 className='py-4 text-2xl font-serif uppercase'>Quick Shop</h1>
                        <ul className='*:hover:text-gray-300 *:hover:underline *:leading-8'>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Home</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Our Shop</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Shop Details</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Shoping Cart</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Checkoput</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Conatct Us</NavLink>
                            </li>
                        </ul>
                    </div>

                    {/* footer section -3 with menu 2 */}
                    <div className='w-full md:w-1/4'>
                        <h1 className='py-4 text-2xl font-serif uppercase'>My Account</h1>
                        <ul className='*:hover:text-gray-300 *:hover:underline *:leading-8'>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Home</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Our Shop</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Shop Details</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Shoping Cart</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Checkoput</NavLink>
                            </li>
                            <li>
                                <span className='inline-block mr-2'><FaAngleRight /></span>
                                <NavLink>Conatct Us</NavLink>
                            </li>
                        </ul>
                    </div>

                    {/* Footer section 4 with newsletter */}
                    <div className='w-full md:w-1/4'>
                        <h1 className='py-4 text-2xl font-serif uppercase tracking-wide'>NEWSLEETER</h1>
                        <p className='pb-3'>Duo stet tempor ipsum sit amet magna ipsum tempor est</p>

                        
                            <input type="email" name="email" id="" placeholder='your email address' className='p-1 bg-white text-black '/>
                            <button type="submit" className='py-1 px-2 bg-blue-600 shadow-lg hover:shadow-cyan-500/50'>
                                Sign up
                            </button>
                       
                        <h1 className='py-4 font-serif  uppercase '>Follow Us</h1>
                        <p className=' *:inline-block *:p-2 *:bg-white *:mx-2 *:text-blue-700 *:text-2xl'>
                            <span ><FaInstagram /></span>
                            <span ><FaFacebook /></span>
                            <span ><FaWhatsapp /></span>
                            <span ><FaInstagram /></span>
                        </p>
                    </div>

                </div>
                
                    <hr />
                    <div className="pt-4 flex flex-col md:flex-row gap-4 justify-between items-center">
                        <h1>© <b className="text-blue-500">Domain</b>. All Rights Reserved. Designed by <b className="text-blue-500">Monu Nagar</b></h1>
                        <img src="./img/payments.png" alt="payment images" />
                    </div>
                </section>
            </footer>
    );
}

export default Footer;