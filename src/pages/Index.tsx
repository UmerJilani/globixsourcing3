import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Search, ShieldCheck, Package, ClipboardCheck, Truck, Tag,
  ShoppingCart, Store, Building2, Globe, Lightbulb, Award,
  CheckCircle2, ArrowRight, Star, Quote
} from "lucide-react";
import heroImg from "@/assets/hero-factory.jpg";
import caseStudyImg from "@/assets/case-study.jpg";

const stats = [
  { value: "500+", label: "Products Sourced" },
  { value: "200+", label: "Verified Suppliers" },
  { value: "10+", label: "Countries Served" },
  { value: "8+", label: "Years Experience" },
];

const services = [
  { icon: Search, title: "Product Sourcing", desc: "Find the best manufacturers for your products worldwide." },
  { icon: ShieldCheck, title: "Supplier Verification", desc: "Rigorous vetting of factories and suppliers." },
  { icon: Package, title: "Product Sampling", desc: "Get samples before committing to production." },
  { icon: ClipboardCheck, title: "Quality Inspection", desc: "On-site quality checks at every production stage." },
  { icon: Truck, title: "Logistics & Shipping", desc: "End-to-end shipping and freight management." },
  { icon: Tag, title: "Private Label Support", desc: "Custom branding and packaging solutions." },
];

const steps = [
  { num: "01", title: "Share Product Details", desc: "Tell us what you need sourced." },
  { num: "02", title: "Supplier Identification", desc: "We find and vet the best factories." },
  { num: "03", title: "Sample Testing", desc: "Receive and approve product samples." },
  { num: "04", title: "Production Monitoring", desc: "We oversee manufacturing quality." },
  { num: "05", title: "Shipping & Delivery", desc: "Products delivered to your door." },
];

const industries = [
  { icon: ShoppingCart, label: "Amazon Sellers" },
  { icon: Store, label: "eCommerce Brands" },
  { icon: Building2, label: "Retail Businesses" },
  { icon: Globe, label: "Importers" },
  { icon: Lightbulb, label: "Startups" },
  { icon: Award, label: "Private Label Brands" },
];

const whyUs = [
  "Verified suppliers with proven track records",
  "Competitive factory pricing — no middlemen",
  "Quality inspection at every stage",
  "Transparent communication & reporting",
  "End-to-end sourcing support",
];

const Index = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", product: "", quantity: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll be in touch shortly.");
    setForm({ name: "", email: "", company: "", product: "", quantity: "" });
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Factory production line" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container mx-auto relative z-10 section-padding">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6">
              Source High-Quality Products Directly From Verified Manufacturers
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              We help Amazon sellers, eCommerce brands, and businesses source reliable products from trusted factories while reducing costs and supply chain risks.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <div className="sm:col-span-2">
  <Button
    type="submit"
    size="lg"
    className="
      w-full
      bg-green-500
      text-white
      hover:bg-transparent
      hover:text-white
      font-heading
      font-semibold
      text-base
      border border-transparent
      hover:border-white
      transition-colors
    "
  >
    Get Free Sourcing Consultation
  </Button>
</div>
              </Link>
              <Link to="/contact">
                <Button 
  size="lg" 
  variant="outline" 
  className="border-primary-foreground/30 text-black hover:bg-primary-foreground/10 font-heading font-semibold text-base px-8"
>
  Request Supplier Quote
</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STATS */}
      <section className="bg-secondary">
        <div className="container mx-auto py-12 px-4">
          <p className="text-center text-secondary-foreground/80 font-heading font-medium mb-8 text-sm uppercase tracking-wider">
            Trusted by Global Brands and eCommerce Sellers
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center animate-count-up">
                <div className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground">{s.value}</div>
                <div className="text-sm text-secondary-foreground/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding">
  <div className="container mx-auto">
    <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">Our Services</h2>
    <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">Comprehensive sourcing solutions from factory to your warehouse.</p>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((s, index) => {
        const Icon = s.icon;
        return (
          <div
            key={s.title}
            className="relative bg-gray-100 p-6 rounded-xl overflow-hidden group hover:shadow-xl transition flex items-center gap-6 min-h-[160px]"
          >
            {/* Icon Circle on Left */}
            <div className="flex-shrink-0 w-20 h-20 bg-[#243a5e] rounded-full flex items-center justify-center p-5">
              <Icon className="text-white w-10 h-10" />
            </div>

            {/* Text Content */}
            <div className="flex flex-col justify-center flex-1">
              <h3 className="text-xl font-semibold text-[#0e213a] mb-2">
                {s.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {s.desc}
              </p>

              {/* Learn More Button, hidden by default */}
              <button
                className="mt-auto inline-block px-4 py-2 text-sm font-semibold text-black bg-white rounded opacity-0 group-hover:opacity-100 transition-opacity hover:shadow-md"
                type="button"
              >
                Learn More
              </button>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>

      {/* HOW IT WORKS */}
      <section className="section-padding" style={{ 
  background: 'linear-gradient(90deg, #0e213a 0%, #1a365a 100%)', 
  color: 'white' 
}}>
  <div className="container mx-auto max-w-7xl">
    <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-2">How It Works</h2>
    <p className="text-center text-white/80 mb-10 max-w-xl mx-auto">Our proven 5-step sourcing process.</p>

    <div className="grid md:grid-cols-5 gap-6">
      {steps.map((s, i) => (
        <div key={s.num} className="bg-white rounded-lg p-6 text-[#0e213a] relative shadow-lg flex flex-col items-center text-center">
          {/* Number circle */}
          <div className="w-12 h-12 rounded-full bg-[#0e213a] text-white flex items-center justify-center font-semibold text-lg mb-4">
            {s.num}
          </div>

          {/* Title */}
          <h3 className="font-heading font-semibold mb-2 text-base">{s.title}</h3>

          {/* Description */}
          <p className="text-sm text-gray-600">{s.desc}</p>

          {/* Arrow between cards */}
          {/* {i < steps.length - 1 && (
            <ArrowRight
              size={24}
              className="hidden md:block absolute top-1/2 right-[-12px] transform -translate-y-1/2 text-[#0e213a]/70"
            />
          )} */}
        </div>
      ))}
    </div>
  </div>
</section>

      {/* INDUSTRIES */}
      <section className="section-padding">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">Industries We Serve</h2>
          <p className="text-center text-muted-foreground mb-12">Tailored sourcing solutions for every business type.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((ind) => (
              <div key={ind.label} className="flex flex-col items-center p-6 rounded-lg border border-border hover:border-accent transition-colors group cursor-default">
                <ind.icon className="text-secondary group-hover:text-accent transition-colors mb-3" size={32} />
                <span className="font-heading font-medium text-sm text-center">{ind.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding section-alt">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">Why Choose Us</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {whyUs.map((item) => (
              <div key={item} className="flex items-start gap-3 bg-card rounded-lg p-4 border border-border">
                <CheckCircle2 className="text-accent flex-shrink-0 mt-0.5" size={20} />
                <span className="font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY */}
      <section className="section-padding">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">Case Study</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
            <img src={caseStudyImg} alt="Product quality inspection" className="rounded-lg shadow-lg" />
            <div>
              <h3 className="font-heading font-bold text-xl mb-2">Kitchen Product — Amazon Brand</h3>
              <p className="text-muted-foreground text-sm mb-6">We helped an Amazon brand source high-quality kitchen products from verified manufacturers, achieving significant cost savings and faster delivery.</p>
              <div className="space-y-3">
                {["30% cost reduction", "MOQ reduced by 50%", "Faster shipping timeline"].map((r) => (
                  <div key={r} className="flex items-center gap-2">
                    <CheckCircle2 className="text-accent" size={18} />
                    <span className="font-heading font-semibold text-sm">{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding section-alt">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { text: "Working with this team helped us find reliable suppliers and significantly reduce sourcing costs.", author: "Amazon Seller" },
              { text: "Their quality inspection process saved us from a costly production mistake. Highly recommended!", author: "eCommerce Brand Owner" },
              { text: "From sourcing to shipping, every step was handled professionally. Our go-to sourcing partner.", author: "Private Label Entrepreneur" },
            ].map((t, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <Quote className="text-accent/30 mb-3" size={32} />
                <p className="text-sm text-muted-foreground mb-4 italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="flex text-accent">
                    {Array(5).fill(0).map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                  </div>
                  <span className="text-xs font-heading font-semibold">— {t.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA FORM */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">Ready to Source Your Next Product?</h2>
          <p className="text-primary-foreground/70 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 text-left">
            <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
            <Input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
            <Input placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
            <Input placeholder="Quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
            <Textarea placeholder="Product Details" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} className="sm:col-span-2 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" rows={4} />
            <div className="sm:col-span-2">
              <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-semibold text-base">
                Get Free Sourcing Consultation
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Index;
