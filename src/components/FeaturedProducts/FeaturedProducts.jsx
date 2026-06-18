import ProductCard from '../ProductCard/ProductCard';

const products = [
  {
    id: 1,
    title: 'Nueces Mariposa',
    price: '4.500',
    image:
      'https://images.unsplash.com/photo-1508747703725-719777637510?w=800'
  },
  {
    id: 2,
    title: 'Té Verde',
    price: '2.900',
    image:
      'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=800'
  },
  {
    id: 3,
    title: 'Harina Integral',
    price: '1.800',
    image:
      'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=800'
  }
];

function FeaturedProducts() {
  return (
    <section className='px-5 mt-8'>
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-2xl font-semibold'>
          Destacados
        </h2>

        <button className='text-[#6f7d5b]'>
          Ver todos
        </button>
      </div>

      <div className='flex gap-4 overflow-x-auto pb-2 pr-5'>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            image={product.image}
            price={product.price}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;