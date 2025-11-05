import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Card from "./Card"
export default function Product() {
    const {id}=useParams()
    const [produit,setproduit]=useState()
useEffect(()=>{
    axios.get(`https://api.escuelajs.co/api/v1/products/${id}`)
    .then(res=>setproduit(res.data))
    .then(error=>console.log(error))
},[])
  return (
    <>
    <Card/>
    </>
  )
}
