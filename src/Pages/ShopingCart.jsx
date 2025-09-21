import React, { useEffect, useState } from 'react';

import { RxCross2 } from "react-icons/rx";

function ShopingCart() {
    const [quantity , setQuantity] = useState(0);
    const [total, setTotal] = useState(0);


    useEffect(()=>{
        setTotal(quantity*2)
    },[quantity])
    return (
        <>
            <section className="py-5 *: max-w-7xl w-[90%] m-auto">
            
                <h1 className='text-xl py-2 pl-5 mb-5 bg-white'>Home/Shop</h1>
                <div className='w-full flex flex-col md:flex-row gap-1 justify-center'>
                    {/* shoping cart items section start */}
                    <div className='w-7xl p-3 overflow-scroll'>
                        <table className="table-auto w-full border-collapse">
  <thead>
    <tr className="bg-white">
      <th className="text-center align-middle py-3">Product</th>
      <th className="text-center align-middle py-3">Price</th>
      <th className="text-center align-middle py-3">Quantity</th>
      <th className="text-center align-middle py-3">Total</th>
      <th className="text-center align-middle py-3">Remove</th>
    </tr>
  </thead>
  <tbody>
    <tr className="*:text-center *:align-middle *:py-4">
      <td>
        <div className="flex items-center justify-center gap-2">
          <img
            src="./img/cat-1.jpg"
            alt="categories images"
            className="object-cover h-[50px] w-[50px] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-3"
          />
          <b>Product Name</b>
        </div>
      </td>
      <td>123</td>
      <td>
        <div className="flex items-center justify-center">
          <input
            type="button"
            value="-"
            name="decrement"
            onClick={() => setQuantity((quantity) => quantity - 1)}
            className="px-2 mx-1 border bg-blue-700 text-white text-2xl"
          />
          <input
            type="text"
            name="item"
            id="item"
            value={quantity}
            className="px-1 border bg-white w-[30px] text-center"
          />
          <input
            type="button"
            value="+"
            name="increment"
            onClick={() => setQuantity((quantity) => quantity + 1)}
            className="px-2 mx-1 border bg-blue-700 text-white text-2xl"
          />
        </div>
      </td>
      <td>{total}</td>
      <td>
        <button className="py-2 px-4 text-white font-bold bg-blue-600 hover:bg-blue-800">
          <RxCross2 />
        </button>
      </td>
    </tr>
  </tbody>
</table>

                    </div>
                    {/* shoping cart items section end */}

                    {/* shoping cart items total section start */}
                    <div className='w-2xl p-3'>
                        <div className='flex items-center'>
                        <input 
                            type="text" 
                            name="couponCode" 
                            id="" 
                            placeholder='Enter your Code' 
                            className='p-2 bg-white'
                            />
                        <button 
                            className="py-2 px-4 text-white font-bold bg-blue-600  hover:bg-blue-800 hover:cursor-pointer">
                                Apply Code
                        </button>
                        </div>

                        <h1 className="font-semibold text-2xl uppercase pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Cart Summary </h1> 
                        <div className='px-5 py-3 text-center bg-white'>
                            <div className='flex justify-between items-center'>
                                <h1>Subtotal</h1>
                                {/* change static value with dynamic values */}
                                <h1>$555</h1> 
                            </div>
                            <div className='flex justify-between items-center'>
                                <h1>Shipping</h1>
                                {/* change static value with dynamic values */}
                                <h1>$50</h1> 
                            </div>
                            <hr />
                            <div className='flex justify-between items-center'>
                                <h1>Total</h1>
                                {/* change static value with dynamic values */}
                                <h1>$600</h1> 
                            </div>
                            <button 
                            className="py-2 px-4 w-100% text-white font-bold bg-blue-600  hover:bg-blue-800 hover:cursor-pointer">
                               Procced To Checkout
                        </button>
                        </div>
                    </div>
                    {/* shoping cart items total section end */}
                </div>
            </section>
        </>
    );
}

export default ShopingCart;