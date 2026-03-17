import { Helmet } from "react-helmet-async";
import { Target, Users, Factory, Zap, Award, Shield } from "lucide-react";
import { motion } from "framer-motion";
import aboutFactory from "@/assets/about-factory.jpg";
import SectionHeading from "@/components/shared/SectionHeading";

const About = () => (
  <>
    <Helmet>
      <title>About MV Fluid | Hydraulic Manufacturing Ahmedabad</title>
      <meta name="description" content="Learn about MV Fluid — a trusted hydraulic manufacturing company in Ahmedabad led by Jayesh Patel, serving heavy industry with precision engineering." />
    </Helmet>

    <section className="py-20 bg-background">
      <div className="container mx-auto">
        <SectionHeading title="About MV Fluid" subtitle="Engineering excellence since day one" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden shadow-subtle"
          >
            <img src={aboutFactory} alt="MV Fluid manufacturing facility in Ahmedabad" className="w-full object-cover" loading="lazy" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-foreground uppercase tracking-tight mb-6">
              Who We Are
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
              MV Fluid is a leading hydraulic systems manufacturer based in Ahmedabad, Gujarat. Led by <strong className="text-foreground">Jayesh Patel</strong>, our team specialises in designing and manufacturing high-performance hydraulic cylinders, power packs, and precision fittings for heavy industry.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
              Operating from our state-of-the-art facility in Kathwada GIDC, we serve industries including construction, agriculture, material handling, and industrial automation across Gujarat and India.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Every product that leaves our workshop is rigorously tested to ensure it meets the highest standards of durability and performance. We believe in engineering solutions that last.
            </p>
          </motion.div>
        </div>
      </div>
    </section>

    <section className="py-20 bg-muted">
      <div className="container mx-auto">
        <SectionHeading title="Our Core Values" subtitle="Guiding principles in everything we do" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Our Mission", desc: "To deliver reliable, precision-engineered hydraulic solutions that power industries and drive growth." },
            { icon: Users, title: "Our Team", desc: "Experienced engineers and skilled technicians dedicated to quality manufacturing and customer satisfaction." },
            { icon: Factory, title: "Our Facility", desc: "State-of-the-art manufacturing unit with modern CNC and precision testing equipment." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="p-8 bg-card shadow-subtle rounded-lg text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <item.icon className="mx-auto mb-4 text-primary" size={40} />
              <h3 className="font-bold text-foreground uppercase tracking-tight mb-3 text-lg">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto">
        <SectionHeading title="Why Choose MV Fluid" subtitle="What sets us apart from the competition" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Award, title: "Industry Experience", desc: "15+ years of proven track record in hydraulic manufacturing and engineering." },
            { icon: Shield, title: "Quality Assurance", desc: "Every product undergoes rigorous testing before leaving our facility." },
            { icon: Zap, title: "Fast Turnaround", desc: "Quick delivery without compromising on quality or precision." },
            { icon: Users, title: "Expert Team", desc: "Experienced engineers dedicated to solving your hydraulic challenges." },
            { icon: Factory, title: "Modern Equipment", desc: "State-of-the-art CNC machines and testing equipment for precision work." },
            { icon: Target, title: "Custom Solutions", desc: "Tailored hydraulic systems designed to your exact specifications." },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-subtle transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <item.icon className="text-primary mb-3" size={32} />
              <h4 className="font-bold text-foreground uppercase tracking-tight mb-2">{item.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 bg-primary">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground uppercase tracking-tight mb-4">
          Ready to Partner With Us?
        </h2>
        <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
          Let's discuss how our hydraulic solutions can support your industrial needs.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:+917874032700"
            className="bg-secondary text-secondary-foreground px-8 py-4 font-bold uppercase tracking-widest hover:bg-secondary-foreground transition-all duration-150"
          >
            Call Us Now
          </a>
          <a
            href="https://wa.me/917874032700"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-primary-foreground text-primary-foreground px-8 py-4 font-bold uppercase tracking-widest hover:bg-primary-foreground hover:text-primary transition-all duration-150"
          >
            Message us
          </a>
        </div>
      </div>
    </section>
  </>
);

export default About;
