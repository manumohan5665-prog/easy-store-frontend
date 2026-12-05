import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import RequireAuth from "./components/RequireAuth";
import Orders from "./pages/Orders";
import { logout } from "./redux/slices/authSlice";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import Recommendations from "./pages/Recommendations";

function ProductDetailRoute() {
  const { id } = useParams();
  return <ProductDetail key={id} />;
}

export default function App() {
  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();
  return (
    <BrowserRouter>
      <nav aria-label="Main navigation">
        <Link to="/" className="fw-bold fs-5 text-decoration-none me-sm-3">
          Easy Store
        </Link>
        <Link to="/">Products</Link>{" "}
        <Link to="/cart">Cart</Link>{" "}
        <Link to="/orders">My orders</Link>{" "}
        <Link to="/profile">My profile</Link>{" "}
        <Link to="/contact">Contact</Link>{" "}
        <Link to="/recommendations">Recommendations</Link>{" "}
        {token ? (
          <button type="button" onClick={() => dispatch(logout())}>
            Sign out
          </button>
        ) : (
          <Link to="/login">Sign in</Link>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetailRoute />} />
        <Route
  path="*"
  element={
    <main>
      <section className="border rounded-3 bg-light p-4 p-md-5 my-4 text-center">
        <h1 className="h2">Page not found</h1>
        <p className="text-body-secondary">
          Check the address or return to the product catalog.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to products
        </Link>
      </section>
    </main>
  }
/>
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route element={<RequireAuth />}>
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/recommendations" element={<Recommendations />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

