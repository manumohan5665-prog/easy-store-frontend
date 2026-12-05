import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import api from "../api/axiosInstance";
import ProductCard from "../components/ProductCard";
import { logout } from "../redux/slices/authSlice";

export default function Recommendations() {
    const token = useSelector((state) => state.auth.token);
    const dispatch = useDispatch();
    const [products, setProducts] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function loadRecommendations() {
            try {
                const { data } = await api.get("/analytics/recommendations", {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });

                setProducts(data.recommendations);
            } catch (requestError) {
                if (controller.signal.aborted) return;

                if (requestError.response?.status === 401) {
                    dispatch(logout());
                    return;
                }

                setError("Could not load your recommendations.");
            }
        }

        loadRecommendations();
        return () => controller.abort();
    }, [token, dispatch]);

    return (
        <main>
            <h1 className="h2 mb-4">Recommended for you</h1>

            {error && <p className="alert alert-danger" role="alert">{error}</p>}

            {products === null && !error && (
                <p role="status">Loading recommendations…</p>
            )}

            {products?.length === 0 && (
                <div className="border rounded-3 bg-light p-3">
                    <p>No recommendations yet.</p>
                    <Link to="/" className="btn btn-outline-primary">
                        Browse products
                    </Link>
                </div>
            )}

            {products?.length > 0 && (
                <ul className="product-grid">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </ul>
            )}
        </main>
    );
}