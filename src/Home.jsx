import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts, addToPanier } from "./Store";
import { Link } from "react-router-dom";

function Home() {
  const dispatch = useDispatch();
  const products = useSelector((data) => data.products.products);
  const search = useSelector((data) => data.products.search);
  const selectedCategory = useSelector((data) => data.products.selectedCategory);

  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory
      ? p.category?.id === parseInt(selectedCategory)
      : true;
    return matchesSearch && matchesCategory;
  });

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4 text-primary fw-bold">Produits</h1>

      <div className="row g-4 justify-content-center">
        {visibleProducts.map((p) => (
          <div
            key={p.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex align-items-stretch"
          >
            <div className="card shadow-sm border-0 rounded-3">
              <img
                src={p.images[0]}
                alt={p.title}
                className="card-img-top"
                style={{
                  height: "200px",
                  objectFit: "cover",
                  borderTopLeftRadius: "12px",
                  borderTopRightRadius: "12px",
                }}
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="card-title fw-bold">{p.title}</h6>
                  <p className="card-text text-muted mb-2">
                    Prix: <strong>{p.price}$</strong>
                  </p>
                </div>
                <div className="mt-auto">
                  <Link
                    to={`/details/${p.id}`}
                    className="btn btn-outline-primary w-100 mb-2"
                  >
                    Voir infos
                  </Link>
                  <button
                    onClick={() => dispatch(addToPanier(p))}
                    className="btn btn-success w-100"
                  >
                    Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filteredProducts.length && (
        <div className="text-center mt-4">
          <button
            onClick={handleLoadMore}
            className="btn btn-outline-secondary px-4 py-2 rounded-pill"
          >
            Charger plus
          </button>
        </div>
      )}

      {filteredProducts.length === 0 && (
        <div className="text-center text-muted mt-5">
          Aucun produit trouvé.
        </div>
      )}
    </div>
  );
}

export default Home;
