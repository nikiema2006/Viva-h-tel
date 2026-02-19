import { Toaster } from '@/components/ui/sonner';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Rooms from './sections/Rooms';
import Restaurant from './sections/Restaurant';
import Spa from './sections/Spa';
import Events from './sections/Events';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-[#0d0a08]">
      <Toaster 
        position="top-center" 
        toastOptions={{
          style: {
            background: '#1a1510',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
          },
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Rooms />
        <Restaurant />
        <Spa />
        <Events />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
