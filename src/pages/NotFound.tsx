import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div>
      <Navbar />
      <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <p className="eyebrow">404</p>
        <h1
          className="font-display mt-4 text-4xl md:text-6xl"
          style={{ fontWeight: 600, letterSpacing: '-0.02em' }}
        >
          Page not found.
        </h1>
        <Link to="/" className="btn btn-outline mt-10">
          <ArrowLeft size={16} /> Back home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
