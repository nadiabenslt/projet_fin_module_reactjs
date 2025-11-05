import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav(props) {
  return (
    <nav className="nav">
  <Link className="nav-link" to="/">Home</Link>
   <li className="nav-item dropdown">
    <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#" role="button" aria-expanded="false">Categorie</a>
    <ul className="dropdown-menu">
{
        props.categorie.map((c,i)=>{
            return <li key={i}><Link className="dropdown-item" to={`/FilterCategory/${c.id}`}>{c.name}</Link></li>
        })
}

    </ul>
  </li>
</nav>
  )
}