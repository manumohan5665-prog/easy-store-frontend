import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";

export default function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const cartCount = useSelector((state) =>
        state.cart.items.reduce((total, item) => total + item.quantity, 0)
    );

    useEffect(() => {
        const controller = new AbortController();

        api.get(`/products/${id}`, { signal: controller.signal })
            .then(({ data }) => {
                const item = data?.product ?? data;

                if (typeof item?.name !== "string") {
                    setError("The API response did not contain the product details.");
                    return;
                }

                setProduct(item);
            })
            .catch((requestError) => {
                if (controller.signal.aborted) return;

                setError(
                    requestError.response?.status === 404
                        ? "Product not found."
                        : "Could not load this product."
                );
            });

        return () => controller.abort();
    }, [id]);

    return (
        <main>
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                <Link to="/" className="btn btn-outline-secondary">
                    <span aria-hidden="true">← </span>
                    Back to products
                </Link>

                <Link to="/cart" className="btn btn-outline-primary d-inline-flex align-items-center gap-2">
                    View cart
                    <span className="badge rounded-pill text-bg-primary" role="status">
                        <span className="visually-hidden">Items in cart: </span>
                        {cartCount}
                    </span>
                </Link>
            </div>

            {error && <p className="alert alert-danger" role="alert">{error}</p>}
            {!product && !error && <p role="status">Loading product…</p>}

            {product && (
                <section className="border rounded-4 bg-white p-3 p-md-4 shadow-sm">
                    <div className="row g-4 align-items-center">
                        {product.image && (
                            <div className="col-12 col-md-6">
                                <div className="d-flex justify-content-center bg-light rounded-3 p-3">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="img-fluid rounded-2 object-fit-contain"
                                        style={{ maxHeight: "26rem" }}
                                        onError={(event) => {
                                            event.currentTarget.hidden = true;
                                        }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className={product.image ? "col-12 col-md-6" : "col-12"}>
                            {product.category && (
                                <p className="small fw-semibold text-body-secondary mb-2">
                                    {product.category}
                                </p>
                            )}

                            <h1 className="h2 fw-bold mb-3">{product.name}</h1>
                            {product.description && (
                                <p className="text-body-secondary mb-4">{product.description}</p>
                            )}

                            <div className="border-top pt-3">
                                {product.price != null && (
                                    <p className="h3 fw-bold text-primary mb-3">
                                        {new Intl.NumberFormat("en-IN", {
                                            style: "currency",
                                            currency: "INR",
                                            minimumFractionDigits: 0,
                                        }).format(product.price)}
                                    </p>
                                )}

                                <button
                                    type="button"
                                    className="btn btn-primary px-4 py-2"
                                    onClick={() => dispatch(addToCart(product))}
                                >
                                    Add to cart
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}