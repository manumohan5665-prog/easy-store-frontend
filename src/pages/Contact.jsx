import { useState } from "react";

export default function Contact() {
    const [feedback, setFeedback] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const fields = new FormData(event.currentTarget);
        const name = fields.get("name").trim();
        const message = fields.get("message").trim();

        if (!name || !message) {
            setFeedback("Please enter a name and a message.");
            return;
        }

        setFeedback("Your form passed validation. No message was sent.");
    }

    return (
        <main>
            <form
                onSubmit={handleSubmit}
                className="mx-auto my-4 rounded-3 border bg-white p-4 shadow-sm"
            >
                <h1 className="h3 mb-1">Contact us</h1>

                <div>
                    <label htmlFor="contact-name" className="form-label">Name</label>
                    <input
                        id="contact-name"
                        name="name"
                        className="form-control"
                        autoComplete="name"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="contact-email" className="form-label">Email</label>
                    <input
                        id="contact-email"
                        name="email"
                        className="form-control"
                        type="email"
                        autoComplete="email"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="contact-message" className="form-label">Message</label>
                    <textarea
                        id="contact-message"
                        name="message"
                        className="form-control"
                        rows={5}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                    Submit
                </button>

                {feedback && (
                    <p className="alert alert-info mb-0" role="status">{feedback}</p>
                )}
            </form>
        </main>
    );
}