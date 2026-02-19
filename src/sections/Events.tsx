import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, Users, Music, Wine, ChefHat, GlassWater } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const events = [
  {
    id: 1,
    title: 'Soirée Gastronomique Étoilée',
    date: '15 Avril 2025',
    time: '19h30',
    description: 'Une soirée exceptionnelle avec notre Chef étoilé et ses invités spéciaux. Menu dégustation en 7 services avec accords mets et vins.',
    image: '/restaurant.jpg',
    icon: ChefHat,
    capacity: 40,
    price: 350,
  },
  {
    id: 2,
    title: 'Dégustation de Champagnes Prestige',
    date: '22 Avril 2025',
    time: '18h00',
    description: 'Découverte des plus grandes maisons de champagne, accompagnée d\'une sélection de canapés raffinés.',
    image: '/event-champagne.jpg',
    icon: Wine,
    capacity: 25,
    price: 180,
  },
  {
    id: 3,
    title: 'Concert Jazz & Cocktails',
    date: '1 Mai 2025',
    time: '20h00',
    description: 'Une soirée jazz intimiste dans notre bar panoramique, avec une carte de cocktails signature créée pour l\'occasion.',
    image: '/event-jazz.jpg',
    icon: Music,
    capacity: 60,
    price: 75,
  },
  {
    id: 4,
    title: 'Masterclass Mixologie',
    date: '8 Mai 2025',
    time: '17h00',
    description: 'Apprenez l\'art des cocktails avec notre chef barman. Dégustation et création de cocktails personnalisés.',
    image: '/pool.jpg',
    icon: GlassWater,
    capacity: 15,
    price: 120,
  },
];

export default function Events() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);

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
      id="events"
      ref={sectionRef}
      className="py-24 bg-[#0d0a08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">
            Agenda
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
            Événements à Venir
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Découvrez nos événements exclusifs et vivez des moments inoubliables 
            au cœur de l'hôtellerie de luxe.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={event.id}
                className={`group relative bg-white/5 rounded-xl overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="relative md:w-2/5 h-48 md:h-auto overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60 md:bg-gradient-to-l" />
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-black" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:w-3/5 p-6">
                    <h3 className="text-xl font-bold text-white mb-3 font-serif group-hover:text-amber-400 transition-colors">
                      {event.title}
                    </h3>
                    
                    <div className="flex flex-wrap gap-3 mb-4 text-sm text-white/60">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-amber-500" />
                        {event.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-amber-500" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-amber-500" />
                        {event.capacity} places
                      </span>
                    </div>

                    <p className="text-white/60 text-sm mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-amber-400">
                        {event.price}€
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-amber-500/50 text-amber-400 hover:bg-amber-500 hover:text-black"
                      >
                        En savoir plus
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Private Events CTA */}
        <div className={`mt-16 text-center bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 rounded-xl p-8 border border-amber-500/20 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-4 font-serif">
            Organisez votre événement privé
          </h3>
          <p className="text-white/60 max-w-xl mx-auto mb-6">
            Mariages, anniversaires, séminaires d'entreprise... Notre équipe d'experts 
            est à votre disposition pour créer l'événement sur mesure de vos rêves.
          </p>
          <Button
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-10"
          >
            Demander un devis
          </Button>
        </div>
      </div>

      {/* Event Details Dialog */}
      <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="max-w-lg bg-[#1a1510] border-white/10 text-white">
          {selectedEvent && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-serif text-white">
                  {selectedEvent.title}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="flex flex-wrap gap-3 mb-4 text-sm">
                  <span className="flex items-center gap-1 text-white/70 bg-white/5 px-3 py-1 rounded-full">
                    <Calendar className="w-4 h-4 text-amber-500" />
                    {selectedEvent.date}
                  </span>
                  <span className="flex items-center gap-1 text-white/70 bg-white/5 px-3 py-1 rounded-full">
                    <Clock className="w-4 h-4 text-amber-500" />
                    {selectedEvent.time}
                  </span>
                  <span className="flex items-center gap-1 text-white/70 bg-white/5 px-3 py-1 rounded-full">
                    <Users className="w-4 h-4 text-amber-500" />
                    {selectedEvent.capacity} places
                  </span>
                </div>
                <p className="text-white/70 mb-6">{selectedEvent.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <span className="text-3xl font-bold text-amber-400">
                      {selectedEvent.price}€
                    </span>
                    <span className="text-white/40 text-sm">/personne</span>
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
