export default function Hero() {
  return (
    <section style={styles.hero}>
      <p style={styles.tag}>Now Delivering in Lagos</p>
      <h1 style={styles.heading}>
        Freshly homemade meals, <span style={styles.highlight}>at your doorstep</span>
      </h1>
      <p style={styles.subtext}>
        Authentic Nigerian home-cooked meals delivered fresh daily.
      </p>
      <a href="#menu" style={styles.btn}>See Today's Menu</a>
    </section>
  );
}

const styles = {
  hero: {
    backgroundColor: "#0d2657",
    textAlign: "center",
    padding: "60px 24px",
    borderBottom: "2px solid #c9a84c",
  },
  tag: {
    display: "inline-block",
    backgroundColor: "#c9a84c",
    color: "#0a1f44",
    fontSize: "12px",
    fontWeight: "bold",
    padding: "4px 16px",
    borderRadius: "20px",
    marginBottom: "16px",
    letterSpacing: "0.05em",
  },
  heading: {
    fontFamily: "Georgia, serif",
    fontSize: "36px",
    color: "#ffffff",
    lineHeight: "1.3",
    marginBottom: "16px",
  },
  highlight: {
    color: "#c9a84c",
  },
  subtext: {
    fontSize: "15px",
    color: "#a0b4d6",
    marginBottom: "28px",
    lineHeight: "1.6",
  },
  btn: {
    display: "inline-block",
    backgroundColor: "#c9a84c",
    color: "#0a1f44",
    fontSize: "14px",
    fontWeight: "bold",
    padding: "12px 28px",
    borderRadius: "40px",
    textDecoration: "none",
  },
};