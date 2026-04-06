import MenuCard from "./MenuCard";

export default function MenuSection({ category, items }) {
  return (
    <div style={styles.section}>
      <h2 style={styles.categoryTitle}>{category}</h2>
      <div style={styles.grid}>
        {items.map((item) => (
          <MenuCard
            key={item.id}
            name={item.name}
            price={item.price}
            desc={item.desc}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  section: {
    padding: "24px 32px",
    borderBottom: "1px solid #1a3a6e",
  },
  categoryTitle: {
    fontFamily: "Georgia, serif",
    fontSize: "20px",
    color: "#c9a84c",
    marginBottom: "16px",
    paddingBottom: "8px",
    borderBottom: "1px solid #c9a84c",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "16px",
  },
};