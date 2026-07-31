import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
  let [apidata,setapidata]=useState([])
  let fetchapi= async ()=>{
    let response= await axios.get(`http://localhost:4000/products`)
     setapidata(response.data)
  }
  useEffect(()=>{
    fetchapi()
  },[])
  // console.log(apidata);
  let navigate=useNavigate()
 
 let viewmore=(id)=>{
   navigate(`/viewmore/${id}`)
  

 }
 //todo:filter categories

 let [filteredarray,setFilteredarray]=useState([])
 useEffect(()=>{
   setFilteredarray(apidata)
 },[apidata])
 let allcategories=["All","men's clothing","jewelery","electronics","women's clothing"]
 let handlecategorybtn=(event)=>{
  let btnName=event.target.innerText
  if(btnName==='All'){
    setFilteredarray(apidata)
  }else{
    let res=apidata.filter((elem)=>{
    return elem.category===btnName
  })
   setFilteredarray(res);

   }

  }
  
  return (
    <>
    <div className="products">
      <div className="category">
        <ul>
          {/* <li><button onClick={ handlecategorybtn}>men's clothing</button></li>
          <li><button onClick={ handlecategorybtn}>jewelery</button></li>
          <li><button onClick={ handlecategorybtn}>electronics</button></li>
          <li><button onClick={ handlecategorybtn}>women's clothing</button></li> */}
          {allcategories.map((elem,index)=>{
            return(
              <li key={index}>
                <button onClick={handlecategorybtn}>{elem}</button>
              </li>
            )
          })}

        </ul>
      </div>
     
      <div className="container">
        {filteredarray.map((elem,index)=>{
          let {id,title,image,price}=elem
          return(
            <div className="card" key={index}>
              <div className="image">
                <img src={image} alt='No image'/>
              </div>
              <div className="title">{title}</div>
              <div className="price">{Math.floor(price*90)}.00/-</div>
              <div className="btn">
                <button onClick={()=>viewmore(id)}>
                  View More
                </button>
              </div>
            </div>
          )
         
        })}
      </div>
    </div>
    
    </>

  )
}

export default LandingPage