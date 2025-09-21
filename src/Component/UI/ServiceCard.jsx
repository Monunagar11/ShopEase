import { MdDone } from "react-icons/md";
import { FaShippingFast } from "react-icons/fa";
import { FaExchangeAlt } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";

function ServiceCard() {
    return (
        <section className="py-0">
            <ul className="max-w-7xl w-[90%] m-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-2xl font-semibold tracking-wide 
                *:list-none *:p-4 *:bg-white *:w-full *:flex *:items-center  *:gap-3 *:text-center *:hover:shadow-xl/30 *:transition ">
                <li ><span className="text-blue-800 "><MdDone /></span>Quality Product</li>
                <li><span className="text-blue-800 "><FaShippingFast /></span>Free Shipping</li>
                <li><span className="text-blue-800 "><FaExchangeAlt /></span>14-Day Return</li>
                <li><span className="text-blue-800 "><FiPhoneCall /></span>24/7 Support</li>
            </ul>

        </section>
    );
}

export default ServiceCard;