import ProductCard from '../ProductCard/ProductCard';

const products = [
  {
    id: 1,
    title: 'Nueces Mariposa',
    price: '4.500',
    image:
      'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Almendras',
    price: '5.200',
    image:
      'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Mix Premium',
    price: '6.100',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    title: 'Avellanas',
    price: '5.800',
    image:
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
  }
];

function ProductsGrid() {
  return (
    <div className='grid grid-cols-2 gap-4 pb-24'>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          title={product.title}
          image={product.image}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default ProductsGrid;