import React from 'react'
import { useState , useEffect } from 'react' ;

const useApi = (apiData) => {

    console.log("apiData in useApi hook " , apiData) ;

    const [data , setData]  = useState(null)   ;
    const [loading ,setLoading] = useState(false) ;

    useEffect(()=>{

        const fetchData = async()=>{

            setLoading(true) ;

            try {

                let response = await fetch(apiData) ; 

                let jsonData = await response.json() ;

                setData(jsonData) ;

                console.log("fetched data " , jsonData) ;

                setLoading(false) ;
                
            } catch (error) {

                console.log("error while fetching data" , error) ; 
                  
                setLoading(false) ;
                setData(null) ;
                
            }
             
        }

        fetchData()  ;


    } , [])


    return { data , loading } ;

    
  
}

export default useApi