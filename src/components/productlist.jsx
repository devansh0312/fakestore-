import React, { useEffect, useState } from 'react'
import { getProducts } from '../api/api'
const Productlist = () => {
    const[products,setProducts]= useState([]);
    const[editId,setEditId]=React.useState(null);
    const[editForm,setEditForm]=React.useState({product:'',price:'',category:''})

    useEffect(()=>{
        const fetchProducts=async()=>{

            try{
                const data= await getProducts();
                setProducts(data);

            }
            catch(error){
                console.error('failed',error)
            }
        };
        fetchProducts();
    },[]);

  return (
    <div>productlist
        {products.map((product)=>(
            <div key={product.id}>
                <h2>{product.product}</h2>
                <p>price:{product.price}</p>
                <p>category:{product.category}</p>
                </div>
        ))}
    </div>
  )
}


export default Productlist
