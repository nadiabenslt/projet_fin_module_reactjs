import { Link } from "react-router-dom"

export default function Card(props){
    return(
      <div className="row">
        {props.product.map((p,i)=>{
          return <div key={i} className="card col-3 " style={{width: "18rem"}}>
        <img className="card-img-top" src={p.images[0]} alt={p.title}/>
  <div className="card-body">
    <h5 className="card-title">{p.title}</h5>
    <p className="card-text">{`${p.description.slice(0,50)}...`}</p>
    <Link to={"/product/"+p.id} className="btn btn-primary">Go somewhere</Link>
  </div>
</div>
        })}
      </div>
        
      )
}