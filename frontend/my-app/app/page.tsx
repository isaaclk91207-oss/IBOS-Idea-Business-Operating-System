"use client";
import React from "react";

export default function BusinessForm() {
    const [formData, setFormData] = React.useState({
        name: "",
        industry: "Gold Shop",
        location: "",
        email: "",
        details: ""
    });

    const [loading, setLoading] = React.useState(false);
    const [result, setResult] = React.useState<any>(null); // AI response သိမ်းရန်

    const handleSubmit = async () => {
        if (!formData.name || !formData.email) {
            alert("အမည်နှင့် အီးမေးလ် ဖြည့်သွင်းပေးပါရန်");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch("http://127.0.0.1:8000/generate-all", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData), // state ထဲက အတိုင်း အကုန်ပို့လိုက်ပါ
            });

            const data = await response.json();

            if (response.ok) {
                // အောင်မြင်ရင် လုပ်မည့်အလုပ်
                alert("Success! I will send the AI-generated website and strategy to your email shortly.");
                console.log("API Result:", data);
                setResult(data.data); // AI ထွက်လာတဲ့ data ကို state ထဲသိမ်း
            } else {
                // Backend က error ပြန်ရင် (ဥပမာ 500 error)
                console.error("Server Error:", data.detail);
                alert(`Error: ${data.detail || "Something went wrong on the server."}`);
            }
        } catch (error) {
            console.error("Fetch Error:", error);
            alert("Error: Unable to connect to the server. Please try again later.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <h1 className="text-4xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-200">
                AI Business Platform
            </h1>

            <div className="luxury-card w-full max-w-md space-y-6">
                <input
                    className="gold-input"
                    placeholder="Shop Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                    className="gold-input"
                    placeholder="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
                <input
                    className="gold-input"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <textarea
                    className="gold-input h-32"
                    placeholder="Business Details"
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                />

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="btn-gold"
                >
                    {loading ? "AI is processing..." : "Export Website & Strategy, Please!"}
                </button>
            </div>

            {/* AI Result ပြသရန် Section (Optional) */}
            {result && (
                <div className="mt-10 p-6 luxury-card max-w-2xl w-full border border-yellow-500/30">
                    <h2 className="text-xl font-bold text-yellow-500 mb-4">AI Result Preview:</h2>
                    <p className="text-white whitespace-pre-wrap leading-relaxed">
                        {result.strategy_summary || "Strategy results are arriving at your email."}
                    </p>
                </div>
            )}
        </div>
    );
}