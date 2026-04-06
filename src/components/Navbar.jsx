export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <span style={styles.logo}>🍽️ Anjy's Cuisine</span>
      <ul style={styles.links}>
        <li><a href="#menu" style={styles.link}>Menu</a></li>
        <li><a href="#subscribe" style={styles.link}>Subscribe</a></li>
        <li><a href="#contact" style={styles.link}>Contact</a></li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 32px",
    backgroundColor: "#0a1f44",
    borderBottom: "2px solid #c9a84c",
  },
  logo: {
    fontFamily: "Georgia, serif",
    fontSize: "22px",
    color: "#c9a84c",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    gap: "24px",
    listStyle: "none",
  },
  link: {
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "14px",
  },
};