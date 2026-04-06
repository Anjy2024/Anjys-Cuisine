import { useState } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [preference, setPreference] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section style={styles.section}>
        <p style={styles.success}>
          🎉 You're subscribed! Check your inbox daily for our menu updates.
        </p>
      </section>
    );
  }

  return (
    <section id="subscribe" style={styles.section}>
      <h2 style={styles.heading}>Get Daily Menu Updates</h2>
      <p style={styles.subtext}>
        Subscribe and we'll send you what's cooking every morning!
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <select
          value={preference}
          onChange={(e) => setPreference(e.target.value)}
          required
          style={styles.input}
        >
          <option value="">-- Select Preferred Category --</option>
          <option>🍛 Rice</option>
          <option>🫕 Swallows</option>
          <option>🥣 Soups</option>
          <option>🍝 Spaghetti & Noodles</option>
          <option>🍳 Breakfast</option>
        </select>

        <button type="submit" style={styles.btn}>
          Subscribe Now
        </button>
      </form>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: "#0d2657",
    padding: "40px 32px",
    borderTop: "2px solid #c9a84c",
    textAlign: "center",
  },
  heading: {
    fontFamily: "Georgia, serif",
    fontSize: "26px",
    color: "#ffffff",
    marginBottom: "10px",
  },
  subtext: {
    fontSize: "14px",
    color: "#a0b4d6",
    marginBottom: "24px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    maxWidth: "420px",
    margin: "0 auto",
  },
  input: {
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #c9a84c",
    backgroundColor: "#0a1f44",
    color: "#ffffff",
    fontSize: "14px",
    outline: "none",
  },
  btn: {
    padding: "12px",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#c9a84c",
    color: "#0a1f44",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  success: {
    fontSize: "18px",
    color: "#c9a84c",
    fontFamily: "Georgia, serif",
  },
};