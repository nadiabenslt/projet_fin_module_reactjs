import { useEffect, useReducer } from 'react';
import axios from 'axios';
import Card from './Card';

function reducer(state, action){

  if (action.type == "SET_CATEGORIES" ){
    return {...state, categories: action.payload}
  }

  else if (action.type == "SET_FILTRED_PRODUCTS"){
    return {...state, FilteredProducts: action.payload}
  }

  else if (action.type == "SET_ID_CATEGORIE"){
    return {...state, idCategorie: action.payload}
  }
  else{
    return state
  }

}

export default function Categorie(props) {


  const initialState = {
    categories: [],
    FilteredProducts : [],
    idCategorie: ""
  }

  const [state, dispatch] = useReducer(reducer, initialState);




  useEffect(()=>{
    axios.get("https://api.escuelajs.co/api/v1/categories")
    .then((response)=>{dispatch({type: "SET_CATEGORIES", payload: response.data})})
    .catch((error)=>{console.log(error.message)})
  }, [])

  useEffect(()=>{
    if (state.idCategorie!= ""){

      axios.get(`https://api.escuelajs.co/api/v1/categories/${state.idCategorie}/products`)

      .then((response)=>{dispatch({type: "SET_FILTRED_PRODUCTS", payload: response.data})})

      .catch((error)=>{console.log(error.message)})

    }else{
      dispatch({type: "SET_FILTRED_PRODUCTS", payload: []})
    }
    
  }, [state.idCategorie])

  return (

    <div>

      <select onChange={(e)=>dispatch({type: "SET_ID_CATEGORIE", payload: e.target.value})} >
        <option value="">---------------</option>
        {state.categories.map((cat, i)=>
          <option value={cat.id} >{cat.name}</option>
        )}
      </select>


    
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>

        {state.FilteredProducts.length == 0 ? (
          props.products.map(
                  (pro)=> 
                    <Card key={pro.id} product={pro} />
                )
                
        ): (
          state.FilteredProducts.map((pro)=>
            <Card key={pro.id} product={pro} />
          )
        )

        } 

      </div>
        
  
      
      </div>
  )
}