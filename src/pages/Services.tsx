import { Search, ShieldCheck, ClipboardCheck, Truck, Tag, Factory } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const servicesList = [
  {
    icon: Search,
    title: "Product Sourcing",
    desc: "We identify and connect you with the best manufacturers worldwide, matching your exact product specifications, quality standards, and budget requirements.",
    benefits: ["Access to 200+ verified factories", "Multi-country sourcing options", "Cost-competitive pricing"],
  },
  {
    icon: ShieldCheck,
    title: "Supplier Verification",
    desc: "Every supplier undergoes our rigorous vetting process including factory audits, business license verification, and production capability assessment.",
    benefits: ["On-site factory audits", "Business credential verification", "Production capacity assessment"],
  },
  {
    icon: ClipboardCheck,
    title: "Quality Inspection",
    desc: "Our quality control team performs thorough inspections at every stage — pre-production, during production, and pre-shipment — to ensure product standards are met.",
    benefits: ["Multi-stage inspections", "Detailed quality reports", "Defect prevention protocols"],
  },
  {
    icon: Truck,
    title: "Logistics & Freight",
    desc: "End-to-end shipping management from factory floor to your warehouse, including customs clearance, freight forwarding, and delivery tracking.",
    benefits: ["Door-to-door delivery", "Customs clearance support", "Real-time shipment tracking"],
  },
  {
    icon: Tag,
    title: "Private Label Manufacturing",
    desc: "Build your own brand with custom packaging, labeling, and product design services. We handle everything from concept to finished product.",
    benefits: ["Custom branding & packaging", "Product design support", "Small MOQ options"],
  },
  {
    icon: Factory,
    title: "OEM/ODM Development",
    desc: "Develop entirely new products or customize existing ones with our OEM/ODM manufacturing partners. From prototyping to mass production.",
    benefits: ["Prototype development", "Engineering support", "Scalable production"],
  },
];

const Services = () => (
  <div>
    {/* Header */}
    <section className="bg-primary section-padding">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">Our Services</h1>
        <p className="text-primary-foreground/70 max-w-xl mx-auto">Comprehensive sourcing and supply chain solutions to help your business grow globally.</p>
      </div>
    </section>

    {/* Services List */}
    <section className="section-padding">
      <div className="container mx-auto space-y-16">
        {servicesList.map((s, i) => (
          <div key={s.title} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:direction-rtl" : ""}`}>
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <s.icon className="text-accent" size={28} />
              </div>
              <h2 className="text-2xl font-heading font-bold mb-3">{s.title}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">{s.desc}</p>
              <ul className="space-y-2">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`bg-muted rounded-lg h-64 flex items-center justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}>
              <s.icon className="text-border" size={80} />
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding bg-secondary text-center">
      <div className="container mx-auto">
        <h2 className="text-3xl font-heading font-bold text-secondary-foreground mb-4">Need a Custom Solution?</h2>
        <p className="text-secondary-foreground/70 mb-8 max-w-lg mx-auto">Tell us about your project and we'll create a tailored sourcing plan for your business.</p>
        <Link to="/contact">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-semibold px-8">
            Get a Free Quote
          </Button>
        </Link>
      </div>
    </section>
  </div>
);

export default Services;
