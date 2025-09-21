import React, { useEffect, useState } from 'react';
import StarRating from '../Component/UI/StarRating';
import User from '../Component/UI/User';
import Cart from './Cart';
import Products from './Products'
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../Features/Product/ProductSlice';


function ShopDetails() {

    const {items, status, error} = useSelector((state)=>state.products);
    const dispatch = useDispatch();
    
    useEffect(()=>{
        dispatch(fetchProductById(1));
        console.log(dispatch(fetchProductById(1)));
    }, [dispatch]);
    

    const [size, setSize] = useState("size-xs");
    const [color , setColor] = useState("Black");
    const [quantity , setQuantity] = useState(0);

    const handleChange =(value)=>{
        setSize(value);
    } 

    const handleColorChange = (value)=>{
        setColor(value);
    }
    

    return (
       <>
        <section className='max-w-7xl w-[90%] m-auto'>
            <div className='p-5 flex flex-col md:flex-row justify-center  gap-5'>
                <div className='overflow-hidden p-5 bg-white w-[300px] h-[400px] '>
                    <img 
                        src={items.image} 
                        alt="Product image"
                        className='object-cover w-full  h-full '  />
                </div>

                <div className='w-full bg-white p-5 *:pb-2'>
                    <p className='text-xl pb-2'>{items.title}</p>
                    <span ><StarRating rating={items.rating?.rate}/>{items.rating?.count}</span>
                    <p className='text-xl font-semibold'>{items.price}</p>
                    <p className='font-light'>{items.description}</p>        
                    {/* ratio button for size start */}
                    <div className='flex gap-5'>
                        <strong>Size:</strong>
                        <div className='*:p-2'>
                            <input 
                                type="radio" 
                                name="size"
                                value="size-xs" 
                                id="size-xs"
                                checked={
                                    size==="size-xs"
                                }
                                onChange={(e) => handleChange(e.target.value)}
                                />
                            <label htmlFor='size-xs'>XS</label>

                            <input 
                                type="radio" 
                                name="size"
                                value="size-s" 
                                id="size-s"
                                checked={
                                    size==="size-s"
                                }
                                onChange={(e) => handleChange(e.target.value)}
                                />
                            <label htmlFor='size-s'>S</label>

                            <input 
                                type="radio" 
                                name="size"
                                value="size-m" 
                                id="size-m"
                                checked={
                                    size==="size-m"
                                }
                                onChange={(e) => handleChange(e.target.value)}
                                />
                            <label htmlFor='size-M'>M</label>

                            <input 
                                type="radio" 
                                name="size"
                                value="size-l" 
                                id="size-l"
                                checked={
                                    size==="size-l"
                                }
                                onChange={(e) => handleChange(e.target.value)}
                                />
                            <label htmlFor='size-l'>L</label>

                            <input 
                                type="radio" 
                                name="size"
                                value="size-xl" 
                                id="size-xl"
                                checked={
                                    size==="size-xl"
                                }
                                onChange={(e) => handleChange(e.target.value)}
                                />
                            <label htmlFor='size-xl'>XL</label>
                            
                        </div>
                        
                    </div>
                    {/* ratio button for size end */}

                    {/* ratio button for color start */}
                    <div className='flex gap-5'>
                        <strong>Color:</strong>
                        <div className='*:p-2'>
                            <input 
                                type="radio" 
                                name="color"
                                value="color-Black" 
                                id="color-Black"
                                checked={
                                    color==="color-Black"
                                }
                                onChange={(e) => handleColorChange(e.target.value)}
                                />
                            <label htmlFor='color-Black'>Black</label>

                            <input 
                                type="radio" 
                                name="color"
                                value="color-White" 
                                id="color-White"
                                checked={
                                    color==="color-White"
                                }
                                onChange={(e) => handleColorChange(e.target.value)}
                                />
                            <label htmlFor='color-White'>White</label>

                            <input 
                                type="radio" 
                                name="color"
                                value="color-Red" 
                                id="color-Red"
                                checked={
                                    color==="color-Red"
                                }
                                onChange={(e) => handleColorChange(e.target.value)}
                                />
                            <label htmlFor='color-Red'>Red</label>

                            <input 
                                type="radio" 
                                name="color"
                                value="color-Blue" 
                                id="color-Blue"
                                checked={
                                    color==="color-Blue"
                                }
                                onChange={(e) => handleColorChange(e.target.value)}
                                />
                            <label htmlFor='color-Blue'>Blue</label>

                            <input 
                                type="radio" 
                                name="color"
                                value="color-Green" 
                                id="color-Green"
                                checked={
                                    color==="color-Green"
                                }
                                onChange={(e) => handleColorChange(e.target.value)}
                                />
                            <label htmlFor='color-Green'>Green</label>
                            
                        </div>
                        
                    </div>
                    {/* ratio button for color end */}

                    <div className='flex items-center p-2 '>
                        <input 
                            type="button" 
                            value="-" 
                            name='decrement' 
                            onClick={() => setQuantity((quantity) => quantity - 1)}
                            className='px-4 mx-2 border-1 bg-blue-700 text-white text-2xl my-auto text-center'
                            />
                        
                        <input 
                            type="text" 
                            name="item" 
                            id="item" 
                            value={quantity} 
                            className='px-1 py-1 border-1 bg-white w-[50px] text-center'/>
                        <input 
                            type="button" 
                            value="+" 
                            name='increament' 
                            onClick={() => setQuantity((quantity) => quantity + 1)}
                            className='px-4 mx-2 border-1 bg-blue-700 text-white text-2xl my-auto text-center'
                            />
                        
                        <button className='ml-3 px-4 py-2 w-350px bg-blue-800 text-white hover:shadow-2xl hover:shadow-cyan-900/50 '>Add To Cart</button>
                    </div>
                </div>

            </div>

            {/* <Cart /> */}
            {/* <Products /> */}
            <User />

        </section>
       </>
    );
}

export default ShopDetails;