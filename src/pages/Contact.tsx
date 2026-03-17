import { Helmet } from "react-helmet-async";
import { Phone, MapPin, Mail, Clock, MessageSquare, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import ContactForm from "@/components/shared/ContactForm";

const Contact = () => (
  <>
    <Helmet>
      <title>Contact MV Fluid | Hydraulic Manufacturer Ahmedabad</title>
      <meta name="description" content="Contact MV Fluid for hydraulic cylinders, power packs, and custom solutions. Call +91 78740 32700 or visit our Ahmedabad facility." />
    </Helmet>

    <section className="py-20 bg-background">
      <div className="container mx-auto">
        <SectionHeading title="Contact Us" subtitle="We'd love to hear from you" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold text-foreground uppercase tracking-tight mb-6">Send Us a Message</h3>
            <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you as soon as possible. For urgent inquiries, call us directly.</p>
            <ContactForm />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground uppercase tracking-tight mb-8">Contact Details</h3>
            
            <div className="space-y-6 mb-10">
              <a href="tel:+917874032700" className="flex items-start gap-4 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <Phone size={24} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground text-sm uppercase tracking-wide mb-1">Phone</h4>
                  <p className="text-foreground font-semibold">+91 78740 32700</p>
                  <p className="text-xs text-muted-foreground mt-1">Call for quick support</p>
                </div>
              </a>

              <a href="https://wa.me/917874032700" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <MessageCircle size={24} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground text-sm uppercase tracking-wide mb-1">WhatsApp</h4>
                  <p className="text-foreground font-semibold">+91 78740 32700</p>
                  <p className="text-xs text-muted-foreground mt-1">Message us anytime</p>
                </div>
              </a>

              <a href="mailto:info@mvfluid.com" className="flex items-start gap-4 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <Mail size={24} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground text-sm uppercase tracking-wide mb-1">Email</h4>
                  <p className="text-foreground font-semibold text-sm break-all">info@mvfluid.com</p>
                  <p className="text-xs text-muted-foreground mt-1">We respond within 24 hours</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-muted">
                <MapPin size={24} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground text-sm uppercase tracking-wide mb-1">Location</h4>
                  <p className="text-foreground font-semibold text-sm">B/41, Asudev Industrial Estate, Kathwada GIDC</p>
                  <p className="text-foreground text-sm">Ahmedabad, Gujarat, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-muted">
                <Clock size={24} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground text-sm uppercase tracking-wide mb-1">Business Hours</h4>
                  <p className="text-foreground text-sm">Monday – Saturday</p>
                  <p className="text-foreground font-semibold">9:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border-l-4 border-primary p-4 rounded">
              <p className="text-sm text-foreground">
                <span className="font-bold">Need Help?</span> Our customer support team is ready to assist you with any questions about our hydraulic solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Map Section */}
    <section className="py-20 bg-muted">
      <div className="container mx-auto">
        <SectionHeading title="Find Us" subtitle="Our facility location" />
        <div className="rounded-lg overflow-hidden shadow-subtle h-96">
          <iframe
            title="MV Fluid Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.5!2d72.68!3d23.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAyJzI0LjAiTiA3MsKwNDAnNDguMCJF!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  </>
);

export default Contact;
