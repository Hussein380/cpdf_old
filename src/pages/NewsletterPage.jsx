import React, { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";
import { toast } from "react-hot-toast";

const NewsletterPage = () => {
    const [formData, setFormData] = useState({
        subject: "",
        text: "",
        headline: "",
        content: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Handler for input changes
    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        const { subject, text, headline, content } = formData;

        if (!subject || !text || !headline || !content) {
            toast.error("All fields are required!");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post(
                "https://cpd-api.onrender.com/api/email/send",
                formData
            );
            toast.success("Newsletter sent successfully!");
            setFormData({
                subject: "",
                text: "",
                headline: "",
                content: "",
            });
        } catch (err) {
            toast.error("Failed to send newsletter.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md">
                <h1 className="text-3xl font-semibold text-center text-primary">Newsletter</h1>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <label htmlFor="subject" className="text-start block text-[14px] font-medium">Subject</label>
                        <input
                            type="text"
                            id="subject"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            value={formData.subject}
                            placeholder="Enter subject"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="text" className="text-start block text-[14px] font-medium">Text Body</label>
                        <textarea
                            id="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            value={formData.text}
                            onChange={handleChange}
                            rows="4"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="headline" className="text-start block text-[14px] font-medium">Headline</label>
                        <input
                            type="text"
                            id="headline"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            value={formData.headline}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="content" className="text-start block text-[14px] font-medium">Content</label>
                        <textarea
                            id="content"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            value={formData.content}
                            onChange={handleChange}
                            rows="6"
                            required
                        />
                    </div>

                    <div className="text-center">
                        <button
                            type="submit"
                            className="bg-primary text-white py-1.5 text-[14px] px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Sending..." : "Send Newsletter"}
                        </button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default NewsletterPage;
