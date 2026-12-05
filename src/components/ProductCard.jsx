import { Link } from "react-router-dom";

const formatPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
});

export default function ProductCard({ product }) {
    return (
        <li className="card shadow-sm border-0 p-3">
            {product.image && (
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-100 rounded object-fit-contain bg-light"
                    style={{ aspectRatio: "4 / 3" }}
                    loading="lazy"
                    onError={(event) => {
                        event.currentTarget.hidden = true;
                    }}
                />
            )}

            <Link
                className="fw-semibold text-dark text-decoration-none"
                to={`/products/${product._id}`}
            >
                {product.name}
            </Link>

            {product.price != null && (
                <span className="fs-5 fw-bold text-primary">
                    {formatPrice.format(product.price)}
                </span>
            )}
        </li>
    );
}