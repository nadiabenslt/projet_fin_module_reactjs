import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCategories, setSearch, setSelectedCategory } from "./Store";
import { Link } from "react-router-dom";

function Nav() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.products.categories);
  const search = useSelector((state) => state.products.search);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Accueil
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/panier">
                Panier 🛒
              </Link>
            </li>
          </ul>

          <form className="d-flex align-items-center gap-2">
            <input className="form-control" type="search" placeholder="Recherche..." value={search} onChange={(e) => dispatch(setSearch(e.target.value))} style={{ width: "180px" }} />
            <select className="form-select" onChange={(e) => dispatch(setSelectedCategory(e.target.value))} style={{ width: "180px" }} >
              <option value="">Toutes les catégories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
