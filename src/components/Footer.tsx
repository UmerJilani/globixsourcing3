import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto section-padding">
      <div className="grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-lg font-heading font-bold mb-4">
            Globix<span className="text-accent">Souring</span>
          </h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Your trusted partner for global product sourcing, supplier verification, and supply chain management.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors">Services</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/70">
           <li className="flex items-center gap-2">
  <Mail size={16} />
  <a href="mailto:contact@globixsourcing.com">contact@globixsourcing.com</a>
</li>
<li className="flex items-center gap-2">
  <Phone size={16} />
  <a href="tel:+8617658092784">+86 1765 8092784</a>
</li>
            <li className="flex items-center gap-2"><MapPin size={16} /> Globix Sourcing</li>
          </ul>
        </div>
      </div>
     <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/50">
  © 2017 globixsourcing. All rights reserved.
</div>
    </div>
  </footer>
);

export default Footer;
