import { useParams } from "react-router-dom"
import Card from "./Card"

export default function FilterCategory(props) {
    const {id}=useParams()
    const produit=props.prodact.filter((p,i)=>p.category.id === parseInt(id)
    )
  return (
    <Card product={produit}/>
  )
}

