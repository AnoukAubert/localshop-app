import Layout from "../../components/Layout/Layout";
import Header from "../../components/Header/Header";
import SearchBar from "../../components/SearchBar/SearchBar";
import HeroCard from "../../components/HeroCard/HeroCard";
import CategoriesSection from "../../components/CategoriesSection/CategoriesSection";
import FeaturedProducts from "../../components/FeaturedProducts/FeaturedProducts";

function Home() {
  return (
    <Layout>
      <Header />
      <SearchBar />
      <HeroCard />
      <CategoriesSection />
      <FeaturedProducts />
    </Layout>
  );
}

export default Home;
