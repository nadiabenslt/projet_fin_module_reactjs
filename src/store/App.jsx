import { BrowserRouter,Routes,Route } from "react-router-dom";
import axios from 'axios'
import { useEffect,useState } from "react";
import Card from "./Card"
import Nav from "./nav";
import FilterCategory from "./FilterCategory";
import NotFound from "./NotFound"
import Product from "./product";
export default function App(){
    const [prodact,setproact]=useState([])
    const [category,setcategory]=useState([])
    
    useEffect(()=>{
        axios.get('https://api.escuelajs.co/api/v1/products')
        .then(res=>setproact(res.data))
        .catch(error=>console.log(error))},[]
    )
     useEffect(()=>{
        axios.get('https://api.escuelajs.co/api/v1/categories')
        .then(res=>setcategory(res.data))
        .catch(error=>console.log(error))}
     ,[])
    return(
         <BrowserRouter>
         <Nav categorie={category}/>
            <Routes>
                <Route  path="*" element={<NotFound/>} />
                <Route path="/" element={<Card product={prodact}/>} />
                <Route path="/FilterCategory/:id" element={<FilterCategory prodact={prodact} />} />
                <Route path="/product/:id" element={<Product  product={prodact} />}/>
            </Routes>
            
        </BrowserRouter>
    )
}