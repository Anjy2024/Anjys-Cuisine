import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import SubscribeForm from "./components/SubscribeForm";
import Footer from "./components/Footer";
import { menuData } from "./data/menuData";

export default function App() {
  return (
    <div style={styles.page}>
      <Navbar />
      <Hero />

      <main id="menu" style={styles.main}>
        {menuData.map((section, index) => (
          <MenuSection
            key={index}
            category={section.category}
            items={section.items}
          />
        ))}
      </main>

      <SubscribeForm />
      <Footer />
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#0a1f44",
    minHeight: "100vh",
    fontFamily: "DM Sans, sans-serif",
  },
  main: {
    backgroundColor: "#0a1f44",
  },
};