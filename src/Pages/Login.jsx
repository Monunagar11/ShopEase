import React from 'react';
import { FaUser } from "react-icons/fa";
import { RiLockPasswordLine } from "react-icons/ri";

function Login() {

    const handleSubmit = (formData)=>{
       const res = Object.fromEntries(formData.entries());
       console.log(res);
    }
    return (
        <>
        <section className="py-5 max-w-7xl w-[90%] m-auto ">
       <div className="max-w-2xl p-5 bg-white m-5 md:m-auto rounded">
        <div className='*:pb-5'>
            <h1 className='text-2xl font-bold'>Log In</h1>
            <p>New user ? <a href="blank" className='text-blue-400'>Register</a></p>
            <form action={handleSubmit} method="post">
            <div className='flex flex-col pb-2'>
                <label htmlFor="username" className='pb-1  flex items-center gap-1'> <FaUser />  Username </label>
                <input type="text" name="username" id="" 
                        placeholder="Monu1121"
                        className='p-2 bg-white rounded border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
            </div>
            <div className='flex flex-col pb-2'>
                <label htmlFor="password" className='pb-1 flex items-center gap-1'><RiLockPasswordLine /> Password </label>
                <input type="password" name="password" id="" 
                        placeholder="user@123"
                        className='p-2 bg-white rounded border-1 border-zinc-400 focus:border-sky-500 focus:outline focus:outline-sky-500' />
            </div>
            <div className='flex justify-between pb-2 '>
                <div>
                    <input type="checkbox" name="rememberme" id="" />
                    <label htmlFor="rememberme" className='pl-2'>Remember Me</label>
                </div>
                <div>
                    <a href="forget" className='text-blue-400'>Forget password</a>
                </div>
            </div>
            <div className='flex justify-center'>
                <button className="py-2 w-full text-white font-bold bg-blue-600 rounded hover:bg-blue-800 hover:cursor-pointer ">
                    Log in
                </button>
            </div>
            </form>
        </div>

       </div>
       </section>
       </>
    );
}

export default Login;