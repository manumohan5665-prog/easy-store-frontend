import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import {
    clearCart,
    removeFromCart,
    setQuantity,
} from "../redux/slices/cartSlice";

const formatPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
}).format;

export default function Cart() {
    const dispatch = useDispatch();
    const items = useSelector((state) => state.cart.items);
    const navigate = useNavigate();
    const token = useSelector((state) => state.auth.token);
    const [shippingAddress, setShippingAddress] = useState("");
    const [placingOrder, setPlacingOrder] = useState(false);
    const [orderError, setOrderError] = useState("");
    const subtotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    async function placeOrder(event) {
        event.preventDefault();

        if (placingOrder) return;

        const address = shippingAddress.trim();

        if (!address) {
            setOrderError("Enter a shipping address.");
            return;
        }

        setOrderError("");
        setPlacingOrder(true);

        try {
            await api.post(
                "/orders",
                {
                    items: items.map((item) => ({
                        product: item._id,
                        quantity: item.quantity,
                    })),
                    shippingAddress: address,
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
        } catch (error) {
            setOrderError(
                error.response?.data?.message ||
                "Could not confirm your order. Check My orders before trying again."
            );
            setPlacingOrder(false);
            return;
        }

        dispatch(clearCart());
        navigate("/orders");
    }

    return (
        <main>
            <h1>Your cart</h1>
            {items.length > 0 && (
                <Link to="/" className="btn btn-outline-secondary mb-4">
                    <span aria-hidden="true">← </span>
                    Continue shopping
                </Link>
            )}

            {items.length === 0 ? (
                <section className="border rounded-3 bg-light p-4 p-md-5 text-center">
                    <h2 className="h4 mb-3">Your cart is empty</h2>
                    <Link to="/" className="btn btn-primary">
                        Browse products
                    </Link>
                </section>
            ) : (
                <div className="row g-4 align-items-start">
                    <section className="col-12 col-md-7" aria-labelledby="cart-items-heading">
                        <h2 id="cart-items-heading" className="h5 mb-3">Cart items</h2>
                        <ul className="list-unstyled d-grid gap-3 mb-3">
                            {items.map((item) => (
                                <li key={item._id} className="card p-3 shadow-sm">
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        {item.image && (
                                            <img
                                                src={item.image}
                                                alt=""
                                                className="rounded bg-light object-fit-contain flex-shrink-0"
                                                width={64}
                                                height={64}
                                                onError={(event) => {
                                                    event.currentTarget.hidden = true;
                                                }}
                                            />
                                        )}

                                        <div>
                                            <h2 className="h5 mb-1">{item.name}</h2>
                                            <p className="text-body-secondary mb-0">{formatPrice(item.price)} each</p>
                                        </div>
                                    </div>

                                    <div className="d-flex flex-wrap align-items-center gap-2">
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            aria-label={`Decrease quantity of ${item.name}`}
                                            disabled={placingOrder || item.quantity === 1}
                                            onClick={() =>
                                                dispatch(setQuantity({ id: item._id, quantity: item.quantity - 1 }))
                                            }
                                        >
                                            −
                                        </button>

                                        <span aria-live="polite">Quantity: {item.quantity}</span>

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            aria-label={`Increase quantity of ${item.name}`}
                                            disabled={placingOrder}
                                            onClick={() =>
                                                dispatch(setQuantity({ id: item._id, quantity: item.quantity + 1 }))
                                            }
                                        >
                                            +
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-outline-danger ms-sm-2"
                                            aria-label={`Remove ${item.name} from cart`}
                                            disabled={placingOrder}
                                            onClick={() => dispatch(removeFromCart(item._id))}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <aside className="col-12 col-md-5" aria-labelledby="cart-summary-heading">
                        <div className="border rounded-3 bg-light p-3 shadow-sm">
                            <h2 id="cart-summary-heading" className="h5 mb-3">Order summary</h2>

                            <p className="d-flex justify-content-between gap-2 border-bottom pb-3 mb-3">
                                <span>Subtotal</span>
                                <strong>{formatPrice(subtotal)}</strong>
                            </p>
                            {token ? (
                                <form onSubmit={placeOrder}>
                                    <label htmlFor="shipping-address">Shipping address</label>

                                    <textarea
                                        id="shipping-address"
                                        className="form-control"
                                        value={shippingAddress}
                                        onChange={(event) => setShippingAddress(event.target.value)}
                                        required
                                        disabled={placingOrder}
                                    />

                                    {orderError && <p role="alert">{orderError}</p>}

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100"
                                        disabled={placingOrder}
                                    >
                                        {placingOrder ? "Placing order…" : "Place order"}
                                    </button>
                                </form>
                            ) : (
                                <Link to="/login">Sign in to place your order</Link>
                            )}
                        </div>
                    </aside>
                </div>
            )}
        </main>
    );
}