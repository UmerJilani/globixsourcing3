import { useState, useRef, useEffect } from "react";
// import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MessageCircle, MapPin, ChevronDown, X } from "lucide-react";

const SERVICES = [
  "Apparel & Fashion", "Electronics", "Home & Kitchen",
  "Beauty & Cosmetics", "Sports & Fitness", "Packaging",
  "Furniture", "Industrial Products",
  "Custom Product"
];

const QUANTITY_OPTIONS = [
  "Under 100 units", "100 – 500 units", "500 – 1,000 units",
  "1,000 – 5,000 units", "5,000 – 10,000 units", "10,000+ units"
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", website: "", company: "",
    product: "", quantity: "", targetPrice: "",
  });
  const [services, setServices] = useState<string[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleService = (service: string) => {
    setServices(prev =>
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setSending(true);
  try {
    const res = await fetch("https://globixsourcing3.vercel.app/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        services: services.join(", ") || "None selected",
      }),
    });

    const data = await res.json();
    if (!data.success) throw new Error(data.message);

    alert(data.message || "Thank you! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", phone: "", website: "", company: "", product: "", quantity: "", targetPrice: "" });
    setServices([]);
  } catch (error) {
    alert("Something went wrong. Please try again.");
  } finally {
    setSending(false);
  }
};

  const labelClass = "block text-base font-heading font-semibold text-foreground mb-2";
  const inputClass = "h-12 text-base px-4";

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary section-padding">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Get a Free Product Sourcing Quote
          </h1>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">
            Share your product requirements and our team will provide a detailed quote within 24 hours.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-heading font-bold mb-6">
            Get A Free Product Sourcing Consultation
          </h2>

          {/* Top border accent above form */}
          <div className="border-t-2 border-accent mb-8" />

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Row 1: Full Name + Business Email */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className={labelClass}>Full Name <span className="text-destructive">*</span></label>
                <Input
                  className={inputClass}
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Business Email <span className="text-destructive">*</span></label>
                <Input
                  className={inputClass}
                  type="email"
                  placeholder="Enter your business email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Row 2: WhatsApp + Company */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className={labelClass}>WhatsApp Number</label>
                <Input
                  className={inputClass}
                  type="tel"
                  placeholder="+1 234 567 890"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Company Name</label>
                <Input
                  className={inputClass}
                  placeholder="Your company name"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>
            </div>

            {/* Row 3: Product Niche + Estimated Quantity */}
            <div className="grid sm:grid-cols-2 gap-6">

              {/* Product Niche multi-select */}
              <div className="flex flex-col" ref={dropdownRef}>
                <label className={labelClass}>Product Niche</label>
                <div
                  className="border border-input rounded-md px-4 py-2 cursor-pointer bg-background flex items-center justify-between min-h-[48px]"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <div className="flex flex-wrap gap-1 flex-1">
                    {services.length === 0 ? (
                      <span className="text-muted-foreground text-base">Select Product Niche</span>
                    ) : (
                      services.map(s => (
                        <span
                          key={s}
                          className="bg-accent/20 text-accent-foreground text-xs px-2 py-1 rounded-full flex items-center gap-1"
                        >
                          {s}
                          <X
                            size={10}
                            className="cursor-pointer"
                            onClick={(e) => { e.stopPropagation(); toggleService(s); }}
                          />
                        </span>
                      ))
                    )}
                  </div>
                  <ChevronDown size={16} className={`ml-2 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                </div>

                {dropdownOpen && (
                  <div className="border border-input rounded-md mt-1 bg-background shadow-md z-50 relative">
                    {SERVICES.map(service => (
                      <div
                        key={service}
                        className={`px-4 py-2.5 cursor-pointer text-sm hover:bg-accent/10 flex items-center gap-2 ${services.includes(service) ? "bg-accent/10 font-medium" : ""}`}
                        onClick={() => toggleService(service)}
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${services.includes(service) ? "bg-accent border-accent" : "border-input"}`}>
                          {services.includes(service) && <span className="text-white text-xs">✓</span>}
                        </div>
                        {service}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Estimated Quantity */}
              <div className="flex flex-col">
                <label className={labelClass}>Estimated Quantity</label>
                <select
                  className="border border-input rounded-md px-4 bg-background text-base h-12 text-foreground"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                >
                  <option value="">Select Quantity</option>
                  {QUANTITY_OPTIONS.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Product Description full width */}
            <div className="flex flex-col">
              <label className={labelClass}>Product Description <span className="text-destructive">*</span></label>
              <Textarea
                className="text-base px-4 py-3"
                placeholder="Describe the product you want to source"
                value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })}
                required
                rows={5}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              disabled={sending}
              className="w-full h-12 text-base bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-semibold"
            >
              {sending ? "Sending..." : "Submit Quote Request"}
            </Button>
          </form>
        </div>
      </section>

      {/* Contact Info Section — below form */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-heading font-bold mb-8">Contact Info</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <a href="mailto:contact@globixsourcing.com" className="flex items-start gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Mail className="text-accent" size={18} />
              </div>
              <div>
                <div className="font-heading font-semibold text-sm">Email</div>
                <div className="text-muted-foreground text-sm group-hover:text-accent transition-colors">
                  contact@globixsourcing.com
                </div>
              </div>
            </a>

            <a href="https://wa.me/+8617658092784" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="text-accent" size={18} />
              </div>
              <div>
                <div className="font-heading font-semibold text-sm">WhatsApp</div>
                <div className="text-muted-foreground text-sm group-hover:text-accent transition-colors">
                  +86 1765 8092784
                </div>
              </div>
            </a>

            <a href="tel:+8617658092784" className="flex items-start gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Phone className="text-accent" size={18} />
              </div>
              <div>
                <div className="font-heading font-semibold text-sm">Phone</div>
                <div className="text-muted-foreground text-sm group-hover:text-accent transition-colors">
                  +86 1765 8092784
                </div>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-accent" size={18} />
              </div>
              <div>
                <div className="font-heading font-semibold text-sm">Office</div>
                <div className="text-muted-foreground text-sm">Global Operations</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

