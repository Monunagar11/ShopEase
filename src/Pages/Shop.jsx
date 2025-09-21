import React from 'react';
import productData from '../api/productData.json'


import { FaShoppingCart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { TbRefresh } from "react-icons/tb";
import { FaSearch } from "react-icons/fa";

function Shop() {
    return (
        <>
        <section className="py-5 *: max-w-7xl w-[90%] m-auto">
            
            <h1 className='text-xl py-2 pl-5 mb-5 bg-white'>Home/Shop</h1>
            <div className='flex flex-col md:flex-row'>
                <aside className='w-full md:w-1/4  py-2 px-1'>
                <h1 className="font-normal text-xl md:text-2xl uppercase pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Filter By Price </h1> 

                <form action="" method="post" className='p-2 bg-white'>
                    <div className='flex justify-between  items-center p-2 '>
                        <div >
                        <input type="checkbox"  name="price-all" id="price-all" />
                        <label htmlFor="price-all" className='pl-4'>Price All</label>
                        </div>
                        <span>1000</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="price-1" id="price-all" />
                        <label htmlFor="price-1" className='pl-4'>0-100 </label>
                        </div>
                        <span>548</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="price-2" id="price-all" />
                        <label htmlFor="price-2" className='pl-4'>100-200</label>
                        </div>
                        <span>320</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="price-3" id="price-all" />
                        <label htmlFor="price-3" className='pl-4'>200-500</label>
                        </div>
                        <span>112</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="price-4" id="price-all" />
                        <label htmlFor="price-4" className='pl-4'>500-1000</label>
                        </div>
                        <span>100</span>
                    </div>
                    
                </form>

                <div className='pt-4'>
                    <h1 className="font-normal text-xl md:text-2xl uppercase pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Filter By Color </h1> 

                <form action="" method="post" className='p-2 bg-white'>
                    <div className='flex justify-between  items-center p-2 '>
                        <div >
                        <input type="checkbox"  name="color-all" id="price-all" />
                        <label htmlFor="color-all" className='pl-4'>Color All</label>
                        </div>
                        <span>1000</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="" id="price-all" />
                        <label htmlFor="black" className='pl-4'>Black </label>
                        </div>
                        <span>548</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="white" id="price-all" />
                        <label htmlFor="white" className='pl-4'>White</label>
                        </div>
                        <span>320</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="red" id="price-all" />
                        <label htmlFor="red" className='pl-4'>Red</label>
                        </div>
                        <span>112</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="green" id="price-all" />
                        <label htmlFor="green" className='pl-4'>Green</label>
                        </div>
                        <span>100</span>
                    </div>
                    
                </form>
                </div>

                <div className='pt-4'>
                    <h1 className="font-normal text-xl md:text-2xl uppercase pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Filter By Size </h1> 

                <form action="" method="post" className='p-2 bg-white'>
                    <div className='flex justify-between  items-center p-2 '>
                        <div >
                        <input type="checkbox"  name="size-all" id="price-all" />
                        <label htmlFor="size-all" className='pl-4'>Size All</label>
                        </div>
                        <span>1000</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="" id="xl" />
                        <label htmlFor="xl" className='pl-4'>Xl </label>
                        </div>
                        <span>548</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="size-s" id="s" />
                        <label htmlFor="s" className='pl-4'>S</label>
                        </div>
                        <span>320</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="size-m" id="m" />
                        <label htmlFor="m" className='pl-4'>M</label>
                        </div>
                        <span>112</span>
                    </div>
                    <div className='flex justify-between  items-center p-2'>
                        <div>
                        <input type="checkbox"  name="size-l" id="l" />
                        <label htmlFor="l" className='pl-4'>L</label>
                        </div>
                        <span>100</span>
                    </div>
                    
                </form>
                </div>
                </aside>
            
                <ul className='w-3/4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 m-auto place-items-center
                        *:bg-white'>
                           
                    {
                        productData.map((data,id)=>{
                            return (
                                <li className='list-none h-[400px] w-[250px] text-center group transition duration-300 hover:shadow-xl/30'>
                                    <div className="w-full h-[300px] relative overflow-hidden">
                                        <img src={data.image} alt="Product image" className="object-cover w-full h-full transition  group-hover:scale-115 group-hover:opacity-50"/>
                                        <ul className="absolute  inset-0 flex justify-center items-center gap-3 bg-white font-bold text-2xl opacity-0 transition duration-300  group-hover:opacity-60 
                                                    *:border-1 *:border-black *:p-1 *:hover:text-blue-500 *:hover:bg-black">
                                            <li><FaShoppingCart /></li>
                                            <li><FaRegHeart /></li>
                                            <li><TbRefresh /></li>
                                            <li><FaSearch /></li>
                                        </ul>
                                    </div>
                                    <p>{data.name}</p>
                                    <h1>{data.price}</h1>
                                    <p>{data.rating}</p>
                                    </li>
                                    )
                        })
                    }
                </ul>  
            </div>        
        </section>
       </>
    );
}

export default Shop;