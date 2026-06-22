import PageHeader from '../../components/PageHeader/PageHeader';
import CategoryRow from '../../components/CategoryRow/CategoryRow';
import Layout from '../../components/Layout/Layout';

const categories = [
  {
    id: 1,
    title: 'Frutos secos',
    count: 48,
    image:
      'https://images.unsplash.com/photo-1508747703725-719777637510?w=800'
  },
  {
    id: 2,
    title: 'Harinas',
    count: 32,
    image:
      'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=800'
  },
  {
    id: 3,
    title: 'Infusiones',
    count: 28,
    image:
      'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=800'
  },
  {
    id: 4,
    title: 'Especias',
    count: 35,
    image:
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=800'
  },
  {
    id: 5,
    title: 'Semillas',
    count: 22,
    image:
      'https://images.unsplash.com/photo-1515543904379-3d757afe72e3?w=800'
  },
  {
    id: 6,
    title: 'Granolas',
    count: 17,
    image:
      'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800'
  },
  {
    id: 7,
    title: 'Legumbres',
    count: 26,
    image:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800'
  },
  {
    id: 8,
    title: 'Aceites',
    count: 14,
    image:
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800'
  },
  {
    id: 9,
    title: 'Endulzantes',
    count: 19,
    image:
      'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=800'
  },
  {
    id: 10,
    title: 'Snacks',
    count: 41,
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800'
  }
];

function Categories() {
  return (
    <Layout>
      <main className='px-5 pt-5'>
        <PageHeader title='Categorías' />

        <div className='flex flex-col gap-4'>
          {categories.map((category) => (
            <CategoryRow
              key={category.id}
              title={category.title}
              count={category.count}
              image={category.image}
            />
          ))}
        </div>
      </main>
    </Layout>
  );
}

export default Categories;