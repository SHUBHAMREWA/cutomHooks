import React from 'react'
import useApi from './utils/cutomHooks/useApi.js'

const Fakestore = () => { 
        
    const {  data, loading}  = useApi("https://fakestoreapi.com/products") ;

     
  return loading ? <h1>Loading....</h1> : 
   (
    <div>Fakestore data  , 
          <div>
            {data?.map((item , index)=>{
                 return <div key={Math.random() + index} style={{border:"1px solid black", margin:"10px", padding:"10px"}}>
                    <h3>{item.title}</h3>
                    <p>Price : ${item.price}</p>
                    <img src={item.image} alt={item.title} style={{height:"100px"}} />
                 </div> 
            })}
          </div>
    </div>
  )
}

export default Fakestore