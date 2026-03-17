import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import productCylinder from "@/assets/product-cylinder.jpg";
import productPowerpack from "@/assets/product-powerpack.jpg";
import productFittings from "@/assets/product-fittings.jpg";
import productCustom from "@/assets/product-custom.jpg";
import SectionHeading from "@/components/shared/SectionHeading";

const services = [
  {
    title: "Hydraulic Cylinders",
    description: "We manufacture a wide range of hydraulic cylinders including single-acting, double-acting, telescopic, and custom-spec cylinders. Our cylinders are built with hardened chrome-plated rods, precision-honed barrels, and high-quality seals for maximum service life.",
    img: productCylinder,
    features: ["Single & Double Acting", "Telescopic Designs", "Custom Specifications", "Chrome-Plated Rods", "Precision Engineering"],
  },
  {
    title: "Power Packs",
    description: "Our hydraulic power packs are compact, efficient, and engineered for continuous duty cycles. Available in standard and custom configurations, they feature high-quality pumps, motors, and control valves suited for diverse industrial applications.",
    img: productPowerpack,
    features: ["Efficient Design", "Continuous Duty", "Custom Configurations", "Quality Components", "Industrial Grade"],
  },
  {
    title: "Hydraulic Fittings",
    description: "Precision-manufactured hydraulic fittings, adapters, and connectors in BSP, NPT, JIC, and metric standards. Our fittings ensure leak-free, high-pressure connections for complete hydraulic system assemblies.",
    img: productFittings,
    features: ["BSP & NPT Standards", "JIC Compatible", "Metric Sizes", "Leak-Free Design", "High Pressure Rated"],
  },
  {
    title: "Custom Engineering",
    description: "Bespoke hydraulic solutions designed from the ground up. From concept to commissioning, our engineering team works with you to develop custom hydraulic systems that meet your exact specifications and operational demands.",
    img: productCustom,
    features: ["Concept to Design", "Full Engineering", "Custom Systems", "Testing & QA", "On-Time Delivery"],
  },
];

const Services = () => (
  <>
    <Helmet>
      <title>Hydraulic Services | MV Fluid Ahmedabad</title>
      <meta name="description" content="Hydraulic cylinders, power packs, fittings, and custom engineering services by MV Fluid in Ahmedabad, Gujarat." />
    </Helmet>

    <section className="py-20 bg-background">
      <div className="container mx-auto">
        <SectionHeading title="Our Services" subtitle="Comprehensive hydraulic solutions for industry" />
        <div className="flex flex-col gap-24">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative group overflow-hidden rounded-lg shadow-subtle">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="text-3xl font-bold text-foreground uppercase tracking-tight mb-4">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6 text-lg">{s.description}</p>
                
                <div className="mb-8">
                  <h4 className="font-bold text-foreground text-sm uppercase tracking-wide mb-3">Key Features:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {s.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://wa.me/917874032700"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary text-primary-foreground px-8 py-3 font-bold uppercase tracking-widest text-sm hover:bg-secondary hover:text-secondary-foreground transition-all duration-150"
                >
                  Enquire Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="py-20 bg-secondary">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-secondary-foreground uppercase tracking-tight mb-4">
          Looking for a Custom Solution?
        </h2>
        <p className="text-secondary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
          Our engineering team specializes in developing bespoke hydraulic systems tailored to your unique industrial requirements.
        </p>
        <a
          href="https://wa.me/917874032700"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-widest hover:bg-primary/90 transition-all duration-150"
        >
          Get Custom Quote
        </a>
      </div>
    </section>
  </>
);

export default Services;
