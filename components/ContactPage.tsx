"use client";
import { useState } from "react";
import { NavBar } from "@/components/NavBar";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async () => {
    const response = await fetch(`${apiUrl}/api/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, message }),
    });
    if (response.ok) {
      setStatus("Message sent successfully.");
      setEmail("");
      setMessage("");
    } else {
      setStatus("Failed to send message.");
    }
  };

  return (
    <main>
      <NavBar />
      <div className="container">
        <div className="card">
          <h1>Contact Us</h1>
          <label>
            Email
            <input className="input" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea className="input" value={message} onChange={(event) => setMessage(event.target.value)} rows={5} placeholder="Describe your request" />
          </label>
          <button className="button" onClick={handleSubmit}>Send Message</button>
          {status ? <p className="notice">{status}</p> : null}
        </div>
      </div>
    </main>
  );
}
