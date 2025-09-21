import React from 'react';
import ProductCard from './ProductCard';
import productData from '../../api/productData.json'

import { FaShoppingCart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { TbRefresh } from "react-icons/tb";
import { FaSearch } from "react-icons/fa";
import StarRating from './StarRating';

function FeaturedProduct() {
    return (
        <section className="py-5 max-w-7xl w-[90%] m-auto">
            <h1 className="font-bold text-2xl md:text-3xl pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Featured Products </h1> 
            <ul className='w-full grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-items-center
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
                                <p><StarRating rating={data.rating} /></p>
                            </li>
                                )
                            })
                }
 
            </ul>

            {/* side 2 images */}
            <div className="w-full  h-[300px] py-10 flex md:flex-row flex-col justify-around items-center gap-10 text-white">
              <div className="overflow-hidden  relative group h-[140px] md:h-full">
                  <img src='./img/offer-1.jpg' alt="Mens fasion img"  className="brightness-50 w-full h-full object-center transition duration-300 group-hover:scale-115 group-hover:rotate-3 "/>
                  <div className="absolute w-full h-full text-center  inset-0 flex flex-col justify-center items-center gap-1 md:gap-3">
                    <h3 className="text-sm md:text-xl font-semibold">Save 20%</h3>
                    <h1 className="text-sm md:text-2xl font-bold">Special Offer</h1>
                    <button className="p-2  font-bold bg-blue-600  hover:bg-blue-800 hover:cursor-pointer">Shop Now</button>
                  </div>
              </div>
              <div className="overflow-hidden  relative group h-[140px] md:h-full">
                  <img src='./img/offer-2.jpg'  alt="Mens fasion img"  className="brightness-50 w-full h-full object-center transition duration-300 group-hover:scale-115 group-hover:rotate-3 "/>
                  <div className="absolute w-full h-full text-center  inset-0 flex flex-col justify-center items-center gap-1 md:gap-3">
                    <h3 className="text-sm md:text-xl font-semibold">Save 20%</h3>
                    <h1 className="text-sm md:text-2xl font-bold">Special Offer</h1>
                    <button className="p-2  font-bold bg-blue-600  hover:bg-blue-800 hover:cursor-pointer">Shop Now</button>
                  </div>
              </div>
            </div>
            
        </section>
    );
}

export default FeaturedProduct;