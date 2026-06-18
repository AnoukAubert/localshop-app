import CategoryCard from "../CategoryCard/CategoryCard";

const categories = [
  {
    id: 1,
    title: "Frutos secos",
    count: 48,
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=800",
  },
  {
    id: 2,
    title: "Harinas",
    count: 32,
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=800",
  },
  {
    id: 3,
    title: "Infusiones",
    count: 18,
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=800",
  },
  {
    id: 4,
    title: "Especias",
    count: 27,
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=800",
  },
];

function CategoriesSection() {
  return (
    <section className="px-5 mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Categorías</h2>

        <button className="text-[#6f7d5b]">Ver todas</button>
      </div>

      <div className='grid grid-cols-2 gap-4'>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            title={category.title}
            image={category.image}
            count={category.count}
          />
        ))}
      </div>
    </section>
  );
}

export default CategoriesSection;
