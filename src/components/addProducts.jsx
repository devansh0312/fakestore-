import React,{useState} from 'react'
import { addProduct } from '../api/api'
import { useNavigate } from 'react-router-dom'
const AddProduct=()=>{
    const[name,setName]=useState('')
    const[price,setPrice]=useState(0)
    const[category,setCategory]=useState('')
    const navigate = useNavigate()

    const handleSubmit=async(e)=>{
        e.preventDefault()
        const newProduct={
            product:name,
            price:price,
            category:category
        }
        try{
            await addProduct(newProduct)
            alert('product added')
            setName('')
            setPrice(0)
            setCategory('')
            navigate('/prodlist')
        }
        catch(error){
            console.error('failed',error)
        }
    }
return (
    <div>
        <form onSubmit={handleSubmit}>
            <h1>Add Product</h1>
            <label>Product Name:</label>
            <input type='text' name='product' value={name}
            onChange={(e)=>setName(e.target.value)}/><br/>
            <label>Price:</label>
             <input type='text' name='price' value={price}
            onChange={(e)=>setPrice(e.target.value)}/><br />
             <label>Category:</label>
             <input type='text' name='category' value={category}
            onChange={(e)=>setCategory(e.target.value)}/><br />
        <button type='submit'>add</button>
        </form>
    </div>

)
}
export default AddProduct
