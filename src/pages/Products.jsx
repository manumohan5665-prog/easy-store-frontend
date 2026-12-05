import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import api from "../api/axiosInstance";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState("");
    const [sort, setSort] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function loadProducts() {
            try {
                const { data } = await api.get("/products", {
                    params: {
                        search: search || undefined,
                        category: category || undefined,
                        sort: sort || undefined,
                    },
                    signal: controller.signal,
                });

                const productList = Array.isArray(data) ? data : data.products;

                if (!Array.isArray(productList)) {
                    setError("The API response did not contain a product list.");
                    return;
                }

                setProducts(productList);
                // 
                if (!search && !category) {
                    const categoryNames = productList
                        .map((product) => product.category)
                        .filter((name) => typeof name === "string" && name.trim());

                    setCategories([...new Set(categoryNames)].sort());
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError("Could not load products. Check that the backend is running.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadProducts();
        return () => controller.abort();
    }, [search, category, sort]);

    return (
        <main>
            <h1>Products</h1>
            <form
                onSubmit={(event) => {
                    event.preventDefault();

                    const nextSearch = searchInput.trim();
                    if (nextSearch === search) return;

                    setLoading(true);
                    setError("");
                    setSearch(nextSearch);
                }}
            >
                <label htmlFor="product-search">Search products</label>
                <input
                    id="product-search"
                    className="form-control"
                    type="search"
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                />
                <button type="submit" className="btn btn-primary">
                    Search
                </button>
            </form>

            <div className="row g-3 mt-2 mb-4">
                <div className="col-12 col-sm-6 col-lg-3">
                    <label htmlFor="product-category" className="form-label">
                        Category
                    </label>
                    <select
                        id="product-category"
                        className="form-select"
                        value={category}
                        onChange={(event) => {
                            setLoading(true);
                            setError("");
                            setCategory(event.target.value);
                        }}
                    >
                        <option value="">All categories</option>
                        {categories.map((name) => (
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <label htmlFor="product-sort" className="form-label">
                        Sort by
                    </label>
                    <select
                        id="product-sort"
                        className="form-select"
                        value={sort}
                        onChange={(event) => {
                            setLoading(true);
                            setError("");
                            setSort(event.target.value);
                        }}
                    >
                        <option value="">Default order</option>
                        <option value="price-low">Price: low to high</option>
                        <option value="price-high">Price: high to low</option>
                        <option value="newest">Newest first</option>
                    </select>
                </div>
            </div>

            {loading && <p role="status">Loading products…</p>}
            {error && <p role="alert">{error}</p>}

            {!loading && !error && products.length === 0 && (
                <p>No products available.</p>
            )}

            <ul className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </ul>
        </main>
    );
}