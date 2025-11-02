// ============================================================================
// PRODUCT GALLERY COMPONENT
// ============================================================================
export function ProductGallery({ images }: { images: string[] }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 my-24">
      <div className="grid grid-rows-2 gap-6">
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={images[0]}
            alt="Product detail 1"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={images[1]}
            alt="Product detail 2"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="bg-gray-100 rounded-lg overflow-hidden">
        <img
          src={images[2]}
          alt="Product main"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
