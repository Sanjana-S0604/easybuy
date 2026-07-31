import React from 'react'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  let navigate=useNavigate()
  let visitToCartitems=()=>{
    navigate(`/cart-items`)

  }
  return (
    <>
    <div className='header-part'>
        <div className="logo" onClick={()=>navigate('/')}>
             <h3>EASY BUY</h3>
        </div>
       
        <div className="search">
        <form>
            <input type="search" placeholder='Enter Product Name' />
            <button>SEARCH</button>
        </form>
        </div>
        <div className="btns">
            <button className='login'>LOGIN</button>
            <button className='cart' onClick={visitToCartitems}>CART</button>
           

        </div>
     
        
        
       
    </div>
    </>
  )
}

export default Header