import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../api/axiosInstance";
import { logout } from "../redux/slices/authSlice";

export default function Profile() {
    const token = useSelector((state) => state.auth.token);
    const dispatch = useDispatch();
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function loadProfile() {
            try {
                const { data } = await api.get("/users/profile", {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });

                const customer = data?.user ?? data?.profile ?? data;

                if (typeof customer?.email !== "string") {
                    setError("The API response did not include a profile email.");
                    return;
                }

                setProfile(customer);
                setName(customer.name ?? "");
                setEmail(customer.email);
            } catch (requestError) {
                if (controller.signal.aborted) return;

                if (requestError.response?.status === 401) {
                    dispatch(logout());
                    return;
                }

                setError("Could not load your profile.");
            }
        }

        loadProfile();
        return () => controller.abort();
    }, [token, dispatch]);
    const [saving, setSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState("");

    async function saveProfile(event) {
        event.preventDefault();
        if (saving) return;

        setError("");
        setSaveMessage("");
        setSaving(true);

        try {
            const { data } = await api.put(
                "/users/profile",
                { name: name.trim(), email: email.trim() },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setProfile(data.user);
            setName(data.user.name);
            setEmail(data.user.email);
            setSaveMessage("Profile updated successfully.");
        } catch (requestError) {
            if (requestError.response?.status === 401) {
                dispatch(logout());
                return;
            }

            setError(requestError.response?.data?.message || "Could not save your profile.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <main>
            {!profile && error && (
                <p className="alert alert-danger" role="alert">{error}</p>
            )}

            {!profile && !error && <p role="status">Loading profile…</p>}

            {profile && (
                <form
                    onSubmit={saveProfile}
                    className="mx-auto my-4 rounded-3 border bg-white p-4 shadow-sm"
                >
                    <h1 className="h3 mb-1">My profile</h1>

                    <div>
                        <label htmlFor="profile-name" className="form-label">Name</label>
                        <input
                            id="profile-name"
                            className="form-control"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            autoComplete="name"
                            required
                            disabled={saving}
                        />
                    </div>

                    <div>
                        <label htmlFor="profile-email" className="form-label">Email</label>
                        <input
                            id="profile-email"
                            className="form-control"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            autoComplete="email"
                            required
                            disabled={saving}
                        />
                    </div>

                    {error && <p className="alert alert-danger mb-0" role="alert">{error}</p>}
                    {saveMessage && (
                        <p className="alert alert-success mb-0" role="status">{saveMessage}</p>
                    )}

                    <button type="submit" className="btn btn-primary w-100" disabled={saving}>
                        {saving ? "Saving…" : "Save changes"}
                    </button>
                </form>
            )}
        </main>
    );
}