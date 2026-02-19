import { useEffect, useRef, useState } from 'react';
import { Bed, Users, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const rooms = [
  {
    id: 1,
    name: 'Chambre Deluxe',
    description: 'Chambre spacieuse avec vue sur la ville',
    price: 250,
    image: '/room-deluxe.jpg',
    size: '35 m²',
    guests: 2,
    amenities: ['WiFi gratuit', 'Petit-déjeuner inclus', 'TV HD', 'Climatisation', 'Minibar'],
    features: ['Lit King Size', 'Bureau de travail', 'Salle de bain en marbre', 'Vue panoramique'],
  },
  {
    id: 2,
    name: 'Suite Exécutive',
    description: 'Suite élégante avec salon séparé',
    price: 450,
    image: '/room-executive.jpg',
    size: '55 m²',
    guests: 2,
    amenities: ['WiFi gratuit', 'Petit-déjeuner inclus', 'TV HD', 'Climatisation', 'Minibar premium'],
    features: ['Salon séparé', 'Chambre avec dressing', 'Salle de bain luxe', 'Vue imprenable'],
  },
  {
    id: 3,
    name: 'Suite Présidentielle',
    description: 'Le summum du luxe et du confort',
    price: 1200,
    image: '/room-presidential.jpg',
    size: '120 m²',
    guests: 4,
    amenities: ['WiFi haut débit', 'Service concierge 24h', 'TV 4K', 'Climatisation', 'Bar privé'],
    features: ['2 chambres', 'Salon privé', 'Salle à manger', 'Terrasse panoramique', 'Jacuzzi'],
  },
];

export default function Rooms() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="rooms"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-[#1a1510] to-[#0d0a08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">
            Nos Hébergements
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
            Chambres & Suites
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Découvrez nos chambres élégantes et nos suites spacieuses, conçues pour offrir 
            le plus grand confort lors de votre séjour à Ouagadougou.
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div
              key={room.id}
              className={`group relative bg-white/5 rounded-lg overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-4 text-white/80 text-sm">
                    <span className="flex items-center gap-1">
                      <Bed className="w-4 h-4" />
                      {room.size}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {room.guests} pers.
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 font-serif">
                  {room.name}
                </h3>
                <p className="text-white/60 text-sm mb-4">
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.amenities.slice(0, 3).map((amenity) => (
                    <span
                      key={amenity}
                      className="text-xs text-amber-400/80 bg-amber-500/10 px-2 py-1 rounded"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-amber-400">
                      {room.price}€
                    </span>
                    <span className="text-white/40 text-sm">/nuit</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-amber-500/50 text-amber-400 hover:bg-amber-500 hover:text-black"
                    onClick={() => setSelectedRoom(room)}
                  >
                    Détails
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Room Details Dialog */}
      <Dialog open={!!selectedRoom} onOpenChange={() => setSelectedRoom(null)}>
        <DialogContent className="max-w-3xl bg-[#1a1510] border-white/10 text-white max-h-[90vh] overflow-y-auto">
          {selectedRoom && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-serif text-white">
                  {selectedRoom.name}
                </DialogTitle>
              </DialogHeader>
              
              <div className="mt-4">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-amber-400 mb-3">
                      Caractéristiques
                    </h4>
                    <ul className="space-y-2">
                      {selectedRoom.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-white/80">
                          <Check className="w-4 h-4 text-amber-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-amber-400 mb-3">
                      Services inclus
                    </h4>
                    <ul className="space-y-2">
                      {selectedRoom.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2 text-white/80">
                          <Check className="w-4 h-4 text-amber-500" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-amber-400">
                      {selectedRoom.price}€
                    </span>
                    <span className="text-white/40">/nuit</span>
                  </div>
                  <Button className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-8">
                    Réserver
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
