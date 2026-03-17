import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "@/components/shared/SectionHeading";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Hydraulic cylinders in warehouse", category: "Products" },
  { src: gallery2, alt: "CNC machining hydraulic components", category: "Manufacturing" },
  { src: gallery3, alt: "Quality testing with pressure gauges", category: "Testing" },
  { src: gallery4, alt: "Power pack assembly line", category: "Assembly" },
  { src: gallery5, alt: "Hydraulic fittings assembly", category: "Components" },
  { src: gallery6, alt: "Heavy duty hydraulic cylinder on machinery", category: "Products" },
];

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <>
      <Helmet>
        <title>Gallery | MV Fluid Hydraulic Manufacturing</title>
        <meta name="description" content="View our gallery of hydraulic manufacturing, products, and facility at MV Fluid Ahmedabad." />
      </Helmet>

      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <SectionHeading title="Our Gallery" subtitle="A look inside our manufacturing facility and products" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <motion.div
                key={img.alt}
                className="overflow-hidden shadow-subtle group cursor-pointer rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                onClick={() => setSelectedImg(img.src)}
              >
                <div className="relative overflow-hidden bg-muted">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-2">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                        </svg>
                      </div>
                      <p className="text-white text-sm font-semibold">{img.category}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedImg(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImg}
              alt="Gallery"
              className="w-full rounded-lg"
            />
          </motion.div>
          <button
            onClick={() => setSelectedImg(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
            aria-label="Close"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
};

export default Gallery;
