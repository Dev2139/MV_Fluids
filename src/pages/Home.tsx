import { Helmet } from "react-helmet-async";
import { Cylinder, Cog, Wrench, Settings, Shield, Clock, Award, ThumbsUp, Star, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import productCylinder from "@/assets/product-cylinder.jpg";
import productPowerpack from "@/assets/product-powerpack.jpg";
import productFittings from "@/assets/product-fittings.jpg";
import productCustom from "@/assets/product-custom.jpg";
import ServiceCard from "@/components/shared/ServiceCard";
import SectionHeading from "@/components/shared/SectionHeading";
import ContactForm from "@/components/shared/ContactForm";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const } },
};

const services = [
  { icon: Cylinder, title: "Hydraulic Cylinders", description: "Custom-built hydraulic cylinders engineered for maximum performance and durability across all industrial applications." },
  { icon: Cog, title: "Power Packs", description: "Compact and efficient hydraulic power pack units designed for reliable operation in demanding environments." },
  { icon: Wrench, title: "Hydraulic Fittings", description: "Precision-manufactured fittings and connectors ensuring leak-free connections for complete hydraulic systems." },
  { icon: Settings, title: "Custom Engineering", description: "Bespoke hydraulic solutions tailored to your exact specifications and industrial requirements." },
];

const strengths = [
  { icon: Shield, title: "High-Quality Manufacturing", desc: "Precision-engineered with premium materials for lasting performance." },
  { icon: Award, title: "Durable Products", desc: "Built to withstand the toughest industrial conditions." },
  { icon: Settings, title: "Custom Solutions", desc: "Tailored hydraulic systems for your unique requirements." },
  { icon: Clock, title: "Fast Service", desc: "Quick turnaround times without compromising on quality." },
];

const products = [
  { img: productCylinder, alt: "Hydraulic cylinder manufactured by MV Fluid" },
  { img: productPowerpack, alt: "Hydraulic power pack unit" },
  { img: productFittings, alt: "Hydraulic fittings and connectors" },
  { img: productCustom, alt: "Custom engineered hydraulic system" },
];

const testimonials = [
  { name: "Rajesh Kumar", company: "Kumar Industries", text: "MV Fluid delivered high-quality hydraulic cylinders on time. Their engineering expertise is unmatched in Ahmedabad.", rating: 5 },
  { name: "Amit Shah", company: "Shah Manufacturing", text: "We've been sourcing power packs from MV Fluid for 3 years. Reliability and durability are their hallmarks.", rating: 5 },
  { name: "Priya Patel", company: "Patel Engineering", text: "Custom hydraulic solutions that perfectly matched our specifications. Exceptional service from Jayesh and team.", rating: 5 },
];

const stats = [
  { number: "500+", label: "Products Delivered" },
  { number: "100+", label: "Industries Served" },
  { number: "15+", label: "Years Experience" },
  { number: "24/7", label: "Customer Support" },
];

const faqs = [
  { question: "What types of hydraulic cylinders do you manufacture?", answer: "We manufacture single-acting, double-acting, telescopic, and custom-spec hydraulic cylinders tailored to your requirements. All cylinders feature hardened chrome-plated rods and precision-honed barrels." },
  { question: "What is your typical turnaround time?", answer: "Standard orders are completed within 7-14 days. Custom engineered solutions may take 2-4 weeks depending on complexity. We prioritize on-time delivery without compromising quality." },
  { question: "Do you offer customization?", answer: "Yes, we specialize in custom hydraulic solutions. Our engineering team works directly with you to design systems that meet your exact specifications and operational demands." },
  { question: "What are your delivery options?", answer: "We deliver across Gujarat and India. We can arrange shipping directly to your location or pickup from our facility in Kathwada GIDC, Ahmedabad." },
  { question: "Do you provide after-sales support?", answer: "Absolutely. We provide comprehensive after-sales support including technical consultations, spare parts, and maintenance guidance. Contact us anytime for assistance." },
  { question: "What payment terms do you offer?", answer: "We offer flexible payment terms including advance payment, 50/50, and credit terms for established customers. Let's discuss what works best for your business." },
];

const Home = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>Hydraulic Manufacturer in Ahmedabad | MV Fluid</title>
        <meta name="description" content="MV Fluid specializes in high-durability hydraulic cylinders, power packs, and custom engineering solutions. Serving Ahmedabad's industrial sector." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src={heroBg} alt="MV Fluid hydraulic manufacturing facility" className="w-full h-full object-cover" loading="eager" />
        </div>
        <div className="relative container mx-auto py-20">
          <motion.div className="max-w-2xl" initial="hidden" animate="visible" variants={fadeUp}>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-secondary-foreground leading-[1.1] tracking-tight">
              Reliable Hydraulic{" "}
              <span className="text-primary">Solutions</span> in Ahmedabad
            </h1>
            <p className="mt-6 text-lg md:text-xl text-secondary-foreground/70 max-w-lg">
              Manufacturing hydraulic cylinders, power packs &amp; fittings for heavy industry with precision engineering.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="tel:+917874032700" className="bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-widest hover:bg-secondary-foreground hover:text-secondary transition-all duration-150">
                Call +91 78740 32700
              </a>
              <a href="#contact" className="border-2 border-secondary-foreground text-secondary-foreground px-8 py-4 font-bold uppercase tracking-widest hover:bg-secondary-foreground hover:text-secondary transition-all duration-150">
                Get a Quote
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">{stat.number}</div>
                <p className="text-primary-foreground/80 uppercase text-sm font-semibold tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <SectionHeading title="Our Services" subtitle="Engineered for performance. Built for durability." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto">
          <SectionHeading title="Why Choose Us" subtitle="Trusted by industries across Gujarat" light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {strengths.map((s) => (
              <div key={s.title} className="p-6 border border-secondary-foreground/10 text-center">
                <s.icon className="mx-auto mb-4 text-primary" size={32} />
                <h3 className="font-bold text-secondary-foreground uppercase tracking-tight mb-2">{s.title}</h3>
                <p className="text-sm text-secondary-foreground/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-20 bg-background">
        <div className="container mx-auto">
          <SectionHeading title="Product Highlights" subtitle="Precision-built hydraulic equipment" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((p) => (
              <div key={p.alt} className="overflow-hidden shadow-subtle group">
                <img src={p.img} alt={p.alt} className="w-full h-48 md:h-64 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto">
          <SectionHeading title="What Our Clients Say" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="p-8 bg-card shadow-subtle">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background">
        <div className="container mx-auto max-w-3xl">
          <SectionHeading title="Frequently Asked Questions" subtitle="Everything you need to know" />
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-card hover:bg-card/80 transition-colors text-left"
                >
                  <h3 className="font-semibold text-foreground pr-4">{faq.question}</h3>
                  <ChevronDown
                    size={20}
                    className={`text-primary shrink-0 transition-transform duration-300 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 py-4 border-t border-border bg-muted/50">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground uppercase tracking-tight">
            Need Hydraulic Solutions?
          </h2>
          <p className="mt-4 text-primary-foreground/80 text-lg max-w-xl mx-auto">
            Get in touch with our team for a free consultation and quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/917874032700"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary text-secondary-foreground px-8 py-4 font-bold uppercase tracking-widest hover:bg-secondary-foreground hover:text-secondary transition-all duration-150"
            >
              Get Quote on WhatsApp
            </a>
            <a
              href="tel:+917874032700"
              className="border-2 border-primary-foreground text-primary-foreground px-8 py-4 font-bold uppercase tracking-widest hover:bg-primary-foreground hover:text-primary transition-all duration-150"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-background">
        <div className="container mx-auto">
          <SectionHeading title="Get in Touch" subtitle="Send us your requirements" />
          <div className="max-w-lg mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
