export default function Footer() {
  return (
    <footer id="contact" style={styles.footer}>
      <p style={styles.logo}>🍽️ Anjy's Cuisine</p>

      <p style={styles.text}>📧 onaekoanjolaoluwa@gmail.com</p>
      <p style={styles.text}>📞 +2348032986191</p>
      <p style={styles.text}>📍 Delivering across Lagos</p>

      <p style={styles.credit}>Made with ❤️ in Lagos</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#0a1f44",
    borderTop: "2px solid #c9a84c",
    textAlign: "center",
    padding: "32px 24px",
  },
  logo: {
    fontFamily: "Georgia, serif",
    fontSize: "20px",
    color: "#c9a84c",
    marginBottom: "12px",
    fontWeight: "bold",
  },
  text: {
    fontSize: "14px",
    color: "#ffffff",
    marginBottom: "8px",
  },
  credit: {
    fontSize: "12px",
    color: "#a0b4d6",
    marginTop: "16px",
  },
};