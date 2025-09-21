import React from 'react';
import CategoriesData from '../../api/CategoriesData.json'

function CatogoriesCard() {
    return (
        <section className='py-5'>
            <div className='max-w-7xl w-[90%] m-auto'>
            <h1 className=' text-2xl font-bold pb-4 md:text-3xl relative after:w-fit after:absolute after:border-1 after:border-dashed after:ml-1 after:top-[50%]'>Catogories</h1>
            <ul className=' grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-center'>
                {
                    CategoriesData.map((data,id)=>{
                        return(
                            <li className='flex items-center gap-5 bg-white hover:bg-blue-400 transition duration-300  group hover:shadow-xl/30 '><span className='h-[90px] w-[90px] overflow-hidden'> <img src={data.image} alt='categories images' className='object-cover h-full w-full group-hover:scale-125 group-hover:rotate-3 group-transition duration-300'/></span> <b>{data.name} <br /> <span className='font-normal'> {data.products} Product </span></b>  </li>
                        )
                    })
                }
            </ul>
            
            </div>
        </section>
    );
}

export default CatogoriesCard;