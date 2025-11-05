import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";


function Details() {
  const { id } = useParams();
  const product = useSelector(state =>
    state.products.products.find(p => p.id === parseInt(id))
  );

  if (!product) return (
    <div>
      <div className="container mt-3">
        <p>Produit non trouvé...</p>
      </div>
    </div>
  );

  return (
    <div>
      <div className="container mt-4">
        <h1 className="mb-3">{product.title}</h1>

        <div id="productCarousel" className="carousel slide mb-3" data-bs-ride="carousel">
          <div className="carousel-inner">
            {product.images?.map((img, idx) => (
              <div key={idx} className={`carousel-item ${idx === 0 ? 'active' : ''}`}>
                <img src={img} className="d-block w-100" alt={product.title} style={{height:"400px", objectFit:"cover"}} />
              </div>
            ))}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#productCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#productCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>

        <p><strong>Description:</strong> {product.description}</p>
        <p><strong>Price:</strong> {product.price}$</p>
      </div>
    </div>
  );
}

export default Details;
