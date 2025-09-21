import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllProducts, fetchProductById } from "../Features/Product/ProductSlice";

function Products(){
    const {items, status, error} = useSelector((state)=>state.products);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(fetchProductById(1));
        console.log(dispatch(fetchProductById(1)));
    },[dispatch]);

    return(
        <>
            <h1>Products</h1>
            {status === 'loading' && <p>Loading cart...</p>}
            {status === 'failed' && <p>Error: {error}</p>}
            <ul>
                {items && items.length > 0 ? (
                items.map((item)=>(
                    <li key={item.id}>
                        name={item.title}
                    </li>
                ))) :
                    (
                        status === "succeeded" &&  <p>{items.title}</p>
                    )
            
            }
                {/* {items.title} */}
            </ul>
        </>
    )
}

export default Products;