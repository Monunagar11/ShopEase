import { FaShoppingCart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { TbRefresh } from "react-icons/tb";
import { FaSearch } from "react-icons/fa";

function ProductCard() {
    return (
        <li className='list-none h-[400px] w-[250px] text-center group transition duration-300 hover:shadow-xl/30'>
                    <div className="w-full h-[300px] relative overflow-hidden">
                        <img src='./img/product-1.jpg' alt="Product image" className="object-cover w-full h-full transition  group-hover:scale-115 group-hover:opacity-50"/>
                        <ul className="absolute  inset-0 flex justify-center items-center gap-3 bg-white font-bold text-2xl opacity-0 transition duration-300  group-hover:opacity-60 
                                       *:border-1 *:border-black *:p-1 *:hover:text-blue-500 *:hover:bg-black">
                            <li><FaShoppingCart /></li>
                            <li><FaRegHeart /></li>
                            <li><TbRefresh /></li>
                            <li><FaSearch /></li>
                        </ul>
                    </div>
                    <p className='py-1 text-xl font-medium font-serif hover:text-blue-600 '>Product Name sam</p>
                    <h1 className='text-xl'>123.65 Rs</h1>
                    <p><StarRating rating={4} /></p>
                </li>
    );
}

export default ProductCard;