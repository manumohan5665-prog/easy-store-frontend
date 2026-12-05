import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../api/axiosInstance";
import { logout } from "../redux/slices/authSlice";

export default function Orders() {
    const token = useSelector((state) => state.auth.token);
    const dispatch = useDispatch();
    const [orders, setOrders] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function loadOrders() {
            try {
                const { data } = await api.get("/orders/my-orders", {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });

                const list = Array.isArray(data) ? data : data?.orders;

                if (!Array.isArray(list)) {
                    setError("The API response did not contain an orders list.");
                    return;
                }

                setOrders(list);
            } catch (requestError) {
                if (controller.signal.aborted) return;

                if (requestError.response?.status === 401) {
                    dispatch(logout());
                    return;
                }

                setError("Could not load your orders. Try again.");
            }
        }

        loadOrders();
        return () => controller.abort();
    }, [token, dispatch]);

    return (
        <main>
            <h1 className="h2 mb-4">My orders</h1>

            {error && <p className="alert alert-danger" role="alert">{error}</p>}

            {!orders && !error && <p role="status">Loading orders…</p>}

            {orders?.length === 0 && (
                <p className="border rounded-3 bg-light p-3">
                    You haven’t placed any orders yet.
                </p>
            )}

            {orders?.length > 0 && (
                <ul className="list-unstyled d-grid gap-3">
                    {orders.map((order) => (
                        <li key={order._id} className="card rounded-3 shadow-sm">
                            <div className="card-body p-3 p-sm-4">
                                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
                                    <div>
                                        <h2 className="h6 text-break mb-1">
                                            Order #{order._id.slice(-8).toUpperCase()}
                                        </h2>

                                        {order.createdAt && (
                                            <p className="small text-body-secondary mb-0">
                                                Placed on{" "}
                                                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                })}
                                            </p>
                                        )}
                                    </div>

                                    {order.status && (
                                        <span className="badge rounded-pill text-bg-light border text-capitalize">
                                            {order.status}
                                        </span>
                                    )}
                                </div>

                                <div className="d-flex justify-content-between align-items-center gap-2 border-top mt-3 pt-3">
                                    <span className="text-body-secondary">Order total</span>
                                    <strong className="fs-5 text-primary">
                                        {order.totalAmount.toLocaleString("en-IN", {
                                            style: "currency",
                                            currency: "INR",
                                        })}
                                    </strong>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}