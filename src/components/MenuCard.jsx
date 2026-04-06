export default function MenuCard({ name, price, desc }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.name}>{name}</h3>
      <p style={styles.desc}>{desc}</p>
      <span style={styles.price}>₦{price.toLocaleString()}</span>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#122b5e",
    border: "1px solid #c9a84c",
    borderRadius: "12px",
    padding: "16px",
  },
  name: {
    fontSize: "15px",
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: "8px",
  },
  desc: {
    fontSize: "13px",
    color: "#a0b4d6",
    marginBottom: "12px",
    lineHeight: "1.5",
  },
  price: {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#c9a84c",
  },
};