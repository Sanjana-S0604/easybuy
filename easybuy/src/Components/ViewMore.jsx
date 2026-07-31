import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'


const ViewMore = () => {
    let params=useParams()
    let productId=params.id
    let [oneProduct, setOneProduct]=useState({})
    let fetchapi= async()=>{
        let response= await axios.get(`http://localhost:4000/products/${productId}`)
        setOneProduct(response.data);

    }
    useEffect(()=>{
        fetchapi()
    },[])
    // console.log(oneProduct);
    let {id,title,price,description,category,image,rating}=oneProduct

    let navigate=useNavigate()
    let closecard=()=>{
        navigate('/')
    }
    //todo:logic for  delete the product
    let handledlete=()=>{
        let bool=window.confirm(`Do you want to delete this product`)
        if(bool){
            axios.delete(`http://localhost:4000/products/${productId}`)
            alert(`product is deleted`)
            navigate('/')
        }else{
            // alert(`Product is not deleted`)
            toast.success(`Product is Not delted`)
        }
    }
    //todo:add the product to the cart items
    let addTocart=()=>{
       let bool= window.confirm(`Do you want to add this product to CART item..?`)
       if(bool){
          axios.post(`http://localhost:4000/cartitems`,oneProduct)
          alert(`Product is added to cart`)
       }else{
        alert(`Product is not added`)
       }


    }
  return (
    <>
    <div className="viewmore-card">
        <div className="container">
         
        <div className="left">
          <div className="box">
            <img src={image} alt={title} />
          </div>
        </div>

      
        <div className="right">
          <h2>{title}</h2>

          <p>
            <strong>Category:</strong> {category}
          </p>

          <p>
            <strong>Price:</strong> ₹{price}
          </p>

          <p>
            <strong>Description:</strong> {description}
          </p>

          {rating && (
            <p>
              <strong>Rating:</strong> {rating.rate} ⭐
            </p>
          )}

          <div className="btns">
            <button onClick={addTocart}>Add To Cart</button>

            <button onClick={handledlete}>
              Delete Product
            </button>

            <button onClick={closecard}>
              Close
            </button>
          </div>
        </div>


        </div>


    </div>
    </>

  )
}

export default ViewMore