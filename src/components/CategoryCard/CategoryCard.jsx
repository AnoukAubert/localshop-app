function CategoryCard({ title, image }) {
  return (
    <div
      className='relative overflow-hidden h-28 rounded-[32px] rounded-br-[70px] cursor-pointer'
    >
      <img
        src={image}
        alt={title}
        className='absolute inset-0 w-full h-full object-cover'
      />

      <div className='absolute inset-0 bg-black/20'></div>

      <div className='absolute bottom-3 left-3'>
        <h3 className='text-white font-medium text-lg'>
          {title}
        </h3>
      </div>
    </div>
  );
}

export default CategoryCard;