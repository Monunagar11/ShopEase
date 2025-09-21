import React from 'react';
import { NavLink } from 'react-router';

function HeroAbout() {
    return (
        <section className='bg-white px-6 py-10 md:py-15'>
            <div className='max-w-7xl m-auto flex flex-col md:flex-row items-center gap-8'>
                <div className='w-full md:w-1/2 text-center md:text-left border-b-black'>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Free Shiping <br />Everywhere</h1>
                    <p className='mb-6'>Spacial offer over product 10,000Rs worldwide</p>
                    <NavLink to="/shop" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
                            Shop Now
                    </NavLink>
                        
                </div>

                <div className="w-full md:w-1/2 flex justify-center">
                    <img src="/heroimg.jpg" alt="E-commerce" className="max-w-full h-auto rounded-lg shadow-lg" />
                </div>

                <div className='w-full md:w-1/2 text-center md:text-left border-b-black'>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Black Friday <br />Clearance</h1>
                    <p className='mb-6'>Upto 80% off on promo all products</p>
                    <NavLink to="/shop" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
                            Shop Now
                    </NavLink>
                </div>

                <div className="w-full md:w-1/2 flex justify-center">
                    <img src="/heroimg.jpg" alt="E-commerce" className="max-w-full h-auto rounded-lg shadow-lg" />
                </div>

            </div>
        </section>
    );
}

export default HeroAbout;