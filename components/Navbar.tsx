import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-slate-900 p-1.5 rounded-lg text-white">
                <Compass size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">SmartTour</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Home</Link>
            <Link to="/generate" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Plan Trip</Link>
            <a href="#" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">Destinations</a>
            <a href="#" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">About</a>
            <Link to="/generate" className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-full font-medium transition-colors">
              Start Planning
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-slate-900 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Home</Link>
            <Link to="/generate" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Plan Trip</Link>
            <a href="#" className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Destinations</a>
            <a href="#" className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">About</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;