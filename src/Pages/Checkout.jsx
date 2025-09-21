function Checkout(){

    const handleSubmit = (formData)=>{
       const res = Object.fromEntries(formData.entries());
       console.log(res);
    }
    return (
        <>
            <section className="py-5 *: max-w-7xl w-[90%] m-auto">
            
                <h1 className='text-xl py-2 pl-5 mb-5 bg-white'>Home/Shop</h1>
                <div className='w-full flex flex-col md:flex-row gap-1 justify-center'>
                    {/* Billing address form section start */}
                    <div className="w-5xl p-3">
                        <h1 className="font-semibold text-2xl uppercase pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Billing Address </h1> 
                        <form action={handleSubmit} method="post">
                        <div className="p-4 bg-white columns-2">
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="firstname">First Name</label>
                                <input type="text" name="firstName" id="" 
                                 placeholder="Monu"
                                 className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="lastname">Last Name</label>
                                <input type="text" name="lastName" id="" 
                                    placeholder="Nagar"
                                    className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="Email">Email</label>
                                <input type="email" name="email" id="" 
                                 placeholder="abc@gmail.com"
                                 className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="MobileNo">Mobile No.</label>
                                <input type="tel" name="mobileNo." id="" 
                                    placeholder="9876543210"
                                    className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="Address1">Address Line 1</label>
                                <input type="text" name="address1" id="" 
                                 placeholder="delhi"
                                 className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="Address1">Address Line 2</label>
                                <input type="text" name="address2" id="" 
                                    placeholder="Chandani chok"
                                    className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="Country">Country</label>
                                <select name="country" id=""
                                    className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500'>
                                    <option value="india">India</option>
                                    <option value="usa">USA</option>
                                    <option value="germany">Germany</option>
                                </select>
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="City">City</label>
                                <input type="text" name="city" id="" 
                                    placeholder="Indore"
                                    className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="state">State</label>
                                <input type="text" name="state" id="" 
                                 placeholder="Madhya Pradesh"
                                 className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                            <div className='flex flex-col pb-2'>
                                <label htmlFor="pincode">Pin Code</label>
                                <input type="text" name="pincode" id="" 
                                    placeholder="456122"
                                    className='p-2 bg-white border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
                            </div>
                        </div>
                        </form>
                    </div>
                    {/* Billing address form section end */}
                    {/* Order Total section start  */}
                    <div className='w-2xl p-3'>
                        <div>
                        <h1 className="font-semibold text-2xl uppercase pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Cart Summary </h1> 
                        <div className='px-5 py-3 text-center bg-white'>
                            <div className='flex justify-between items-center'>
                                <h1>Product1</h1>
                                <h1>$121</h1> 
                            </div>
                            <div className='flex justify-between items-center'>
                                <h1>Product2</h1>
                                <h1>$225</h1> 
                            </div>
                            <div className='flex justify-between items-center'>
                                <h1>Product3</h1>
                                <h1>$111</h1> 
                            </div>
                            <hr />
                            <div className='flex justify-between items-center pt-4'>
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
                        <div className="pt-4">
                        <h1 className="font-semibold text-2xl uppercase pb-4 relative after:absolute after:w-fit after:border-1 after:border-dashed after:ml-1 after:top-[50%] ">Payment</h1> 
                        <div className='px-5 py-3 bg-white'>
                            <div>
                                <input type="radio" name="paypal" id="" />
                                <label htmlFor="paypal">PayPal</label>
                            </div>
                            <div>
                                <input type="radio" name="upi" id="" />
                                <label htmlFor="upi">UPI</label>
                            </div>
                            <div>
                                <input type="radio" name="bankTransfer" id="" />
                                <label htmlFor="bankTransfer">Bank Transfer</label>
                            </div>
                        </div>
                        </div>

                        </div>
                    </div>
                    {/* Order Total section ends here */}

                </div>
            </section>
        </>
    )
}

export default Checkout;