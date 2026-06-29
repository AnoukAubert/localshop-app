function CategoryRow({ title, count, image }) {
  return (
    <div className="relative h-28 overflow-hidden rounded-[28px] shadow-sm">
      <img
        src={image}
        alt={title}
        className="absolute right-0 top-0 h-full w-[70%] object-cover"
      />
      <div
        className="absolute inset-y-0 left-0 bg-[#DCCFBA] flex flex-col justify-center px-5"
        style={{
          width: "62%",
          borderBottomRightRadius: "150px",
        }}
      >
        <h3 className="font-semibold text-[#222222] text-lg">{title}</h3>

        <p className="text-gray-500 text-sm mt-1">{count} productos</p>
      </div>
    </div>
  );
}

export default CategoryRow;