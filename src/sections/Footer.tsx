import { Star, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const footerLinks = {
  hotel: [
    { name: 'Chambres', href: '#rooms' },
    { name: 'Restaurant', href: '#restaurant' },
    { name: 'Spa', href: '#spa' },
    { name: 'Événements', href: '#events' },
  ],
  services: [
    { name: 'Concierge', href: '#' },
    { name: 'Transfert aéroport', href: '#' },
    { name: 'Location de voiture', href: '#' },
    { name: 'Excursions', href: '#' },
  ],
  legal: [
    { name: 'Mentions légales', href: '#' },
    { name: 'Politique de confidentialité', href: '#' },
    { name: 'Conditions générales', href: '#' },
    { name: 'CGV', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0a0705] border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-bold text-gradient font-serif tracking-wide">
                VIVA HOTEL
              </span>
            </div>
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-2 text-amber-400 text-xs tracking-widest uppercase">
                5 Étoiles
              </span>
            </div>
            <p className="text-white/60 mb-6 max-w-sm">
              L'excellence de l'hôtellerie de luxe à Ouagadougou. 
              Un séjour inoubliable dans un cadre exceptionnel.
            </p>
            <div className="space-y-3">
              <a href="tel:+22625300000" className="flex items-center gap-3 text-white/60 hover:text-amber-400 transition-colors">
                <Phone className="w-4 h-4" />
                +226 25 30 00 00
              </a>
              <a href="mailto:contact@vivahotel.com" className="flex items-center gap-3 text-white/60 hover:text-amber-400 transition-colors">
                <Mail className="w-4 h-4" />
                contact@vivahotel.com
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <MapPin className="w-4 h-4" />
                Boulevard Tensoba Benda, Ouagadougou
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">L'Hôtel</h4>
            <ul className="space-y-3">
              {footerLinks.hotel.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Légal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm text-center md:text-left">
              © 2025 VIVA HOTEL. Tous droits réservés.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com/Vivahotel4"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-amber-500 hover:text-black transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-amber-500 hover:text-black transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-amber-500 hover:text-black transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-amber-500 hover:text-black transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
