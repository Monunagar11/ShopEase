import React from 'react';
import GeoMap from '../Component/UI/GeoMap';
import { FaLocationDot } from 'react-icons/fa6';
import { IoIosCall } from 'react-icons/io';
import { MdEmail } from 'react-icons/md';


function Contact() {

    const handleSubmit = (formData)=>{
       const res = Object.fromEntries(formData.entries());
       console.log(res);
    }

    return (
        <>
        <section className="py-5 *: max-w-7xl w-[90%] m-auto">
            
            <h1 className='text-xl py-2 pl-5 mb-5 bg-white'>Home/Shop</h1>
            <h1 className="font-semi-bold text-2xl md:text-3xl uppercase pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Contact Us </h1> 

            <div className="py-4 px-2 flex gap-10 flex-col lg:flex-row ">
                <div className='max-w-4xl py-6 px-4 bg-white'>
                    <form action={handleSubmit} method="post" >
                        <input 
                            type="text" 
                            name="username" 
                            id="" 
                            placeholder='YourName'
                            className='w-full mb-4 p-2 bg-white border-1'/>

                        <input 
                            type="email" 
                            name="email" 
                            id="" 
                            placeholder='Your Email'
                            className='w-full mb-4 p-2 bg-white border-1'/>

                        <input 
                            type="text" 
                            name="subject" 
                            id="" 
                            placeholder='Subject'
                            className='w-full mb-4 p-2 bg-white border-1'/>

                        <textarea 
                        rows="5"
                        name="YourMessage" 
                        id=""
                        placeholder='Enter your message'
                        className='w-full mb-4 p-2 bg-white border-1'
                        ></textarea>

                        <button 
                            type="submit" 
                            className='px-10 py-2 bg-blue-500 text-white w-100px font-semibold rounded hover:bg-blue-700 hover:shadow-lg hover:shadow-cyan-800/50 transition duration-300' >
                                Send Message
                        </button>
                    </form>

                </div>
                    
                <div className="min-h-[500px] w-2xl">
                    <div className='p-4 bg-white '>
                        <GeoMap />
                    </div>
                    <div className='p-4 bg-white'>
                        <p className='py-2'><span className='inline-block mr-2 text-blue-500'><FaLocationDot /></span>123 Street, New York, USA</p>
                        <p className='py-2'><span className='inline-block mr-2 text-blue-500'><MdEmail /></span>info@example.com</p>
                        <p className='py-2'><span className='inline-block mr-2 text-blue-500'><IoIosCall /></span>+012 345 67890</p>
                                            
                    </div>
                </div>
            </div>
        </section>
        
        </>
    );
}

export default Contact;