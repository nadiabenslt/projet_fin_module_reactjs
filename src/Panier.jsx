import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPanier, addToPanier } from "./Store";

function Panier() {
  const dispatch = useDispatch();
  const panier = useSelector((data) => data.products.panier);

  const total = panier.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4 text-primary fw-bold">🛒 Mon Panier</h1>

      {panier.length === 0 ? (
        <div className="alert alert-warning text-center fs-5">
          Votre panier est vide 
        </div>
      ) : (
        <>
          <div className="row g-3">
            {panier.map((p) => (
              <div key={p.id} className="col-12 col-md-6 col-lg-4">
                <div className="card shadow-sm border-0 rounded-3 h-100">
                  <img src={p.images[0]} alt={p.title} className="card-img-top" style={{ height: "200px", objectFit: "cover", borderTopLeftRadius: "12px", borderTopRightRadius: "12px"}}/>
                  <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title fw-bold">{p.title}</h5>
                      <p className="card-text text-muted mb-1">
                        Prix: <strong>{p.price}$</strong>
                      </p>
                      <p className="card-text">
                        Quantité: <strong>{p.quantity}</strong>
                      </p>
                    </div>

                    <div className="mt-auto d-flex justify-content-between">
                      <button
                        className="btn btn-outline-success btn-sm"
                        onClick={() => dispatch(addToPanier(p))}
                      >
                        +
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => dispatch(removeFromPanier(p.id))}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card mt-5 shadow-sm border-0 rounded-3">
            <div className="card-body text-center">
              <h4 className="fw-bold">Total à payer : {total.toFixed(2)} $</h4>
              <button className="btn btn-primary btn-lg mt-3 px-4">
                Passer la commande
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Panier;
