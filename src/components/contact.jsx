import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAIL, links } from "../content";

export default function Contact() {
  // "idle", "sending", "sent" or "error"
  const [status, setStatus] = useState("idle");

  const sendEmail = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm("service_rpzp8cq", "template_i47ouzc", form, {
        publicKey: "user_rTGEWElIw9Z8D9JObO3Qi",
      });
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <footer className="contact" id="contact">
      <div>
        <h2>Get in touch</h2>
        <p>Yachts, software, or both: I'd like to hear from you.</p>
        <ul>
          {links.map((link) => (
            <li key={link.name}>
              <a href={link.url}>{link.name === "Email" ? EMAIL : link.name}</a>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={sendEmail}>
        <label>
          Name
          <input name="user_name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="user_email" type="email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" maxLength="500" required />
        </label>
        <button disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <p role="status">
          {status === "sent" && "Thanks, your message was sent."}
          {status === "error" &&
            `Your message wasn't sent. Please email me at ${EMAIL} instead.`}
        </p>
      </form>
    </footer>
  );
}
