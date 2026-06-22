
import { FiFilter, FiSliders, FiGrid } from "react-icons/fi";import Layout from "../../components/Layout/Layout";
import PageHeader from "../../components/PageHeader/PageHeader";
import SearchBar from "../../components/SearchBar/SearchBar";
import ProductsGrid from "../../components/ProductsGrid/ProductsGrid";


function Products() {
  return (
    <Layout>
      <main className="px-5 pt-5">
        <PageHeader title="Productos" />

        <SearchBar />

        <div className="flex justify-between items-center mt-5 mb-5 text-sm text-gray-600">
          <button className="flex items-center gap-2">
            <FiFilter />
            Filtros
          </button>

          <button className="flex items-center gap-2">
            <FiSliders />
            Ordenar
          </button>

          <button className="flex items-center gap-2">
            <FiGrid />
            Vista
          </button>
        </div>

        <ProductsGrid />
      </main>
    </Layout>
  );
}

export default Products;
