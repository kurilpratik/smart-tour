import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Calendar,
  Headphones,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import DestinationCard from "../components/DestinationCard";
import { Destination } from "../types";

const MOCK_DESTINATIONS: Destination[] = [
  {
    id: 1,
    name: "El Nido",
    location: "Palawan",
    rating: 4.9,
    reviews: 1200,
    price: "₱4,999",
    image:
      "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?q=80&w=800&auto=format&fit=crop",
    tags: ["Beach", "Nature"],
  },
  {
    id: 2,
    name: "Baguio City",
    location: "Benguet",
    rating: 4.6,
    reviews: 950,
    price: "₱3,200",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    tags: ["Mountain", "Cold"],
  },
  {
    id: 3,
    name: "Siargao",
    location: "Surigao del Norte",
    rating: 4.8,
    reviews: 2100,
    price: "₱5,500",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    tags: ["Surf", "Island"],
  },
  {
    id: 4,
    name: "Vigan",
    location: "Ilocos Sur",
    rating: 4.7,
    reviews: 780,
    price: "₱4,250",
    image:
      "https://images.unsplash.com/photo-1505691723518-36a0b32c0b59?auto=format&fit=crop&w=800&q=80",
    tags: ["History", "Culture"],
  },
];

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2670&auto=format&fit=crop"
            alt="Scenic Coastal Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-slate-900/40" />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto space-y-8 mt-10">
          <h1 className="text-7xl md:text-9xl font-bold text-white tracking-tighter drop-shadow-2xl">
            WANDER<span className="text-emerald-400">.</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-50 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-lg">
            Discover breathtaking destinations across the Philippines with
            curated tours, local insights, and hassle-free planning all in one
            platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center pt-8">
            <Link
              to="/generate"
              className="px-10 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 text-lg"
            >
              Plan Your Trip <ArrowRight size={20} />
            </Link>
            <button className="px-10 py-4 bg-white/10 border-2 border-white/30 backdrop-blur-md text-white rounded-full font-bold hover:bg-white/20 transition-all text-lg">
              Explore Destinations
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Why Thousands of Travelers Choose <br />
              <span className="text-emerald-600">SmartTour</span> for Their
              Philippine Adventures
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              From pristine beaches to cultural hotspots, we make exploring the
              Philippines easier, safer, and more exciting with expert-crafted
              itineraries and round-the-clock support.
            </p>

            <div className="flex gap-12 pt-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-3 text-xl font-bold shadow-lg shadow-slate-200">
                  12k
                </div>
                <p className="text-sm text-slate-600 font-semibold">
                  Happy Travelers
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-3 text-xl font-bold shadow-lg shadow-slate-200">
                  10+
                </div>
                <p className="text-sm text-slate-600 font-semibold">
                  Years Experience
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-3 text-xl font-bold shadow-lg shadow-slate-200">
                  50+
                </div>
                <p className="text-sm text-slate-600 font-semibold">
                  Destinations
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: ShieldCheck,
                title: "Local Expertise",
                desc: "Our Filipino travel experts craft unique experiences with insider knowledge you won't find in typical tours.",
              },
              {
                icon: Calendar,
                title: "All-in-One Booking",
                desc: "Book everything in one place—easy, fast, and hassle-free, whether for quick getaways or planned vacations.",
              },
              {
                icon: Headphones,
                title: "24/7 Support",
                desc: "We're here anytime, anywhere. Get real-time help anytime you need it before, during, or after your trip.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="flex gap-6 p-6 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-100 group"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                  <feature.icon size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="bg-slate-50 py-24 px-4 rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
                Top Destinations
              </h2>
              <p className="text-slate-500 max-w-xl text-lg">
                From island escapes to cool mountain towns, discover where your
                next journey will take you.
              </p>
            </div>
            <div className="hidden md:flex gap-3">
              <button className="p-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:shadow-md transition-all">
                <ChevronLeft size={24} className="text-slate-700" />
              </button>
              <button className="p-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:shadow-md transition-all">
                <ChevronRight size={24} className="text-slate-700" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_DESTINATIONS.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>

          <div className="mt-12 text-center md:text-left">
            <Link
              to="/generate"
              className="px-8 py-3 bg-slate-900 text-white rounded-xl text-base font-semibold hover:bg-slate-800 transition-colors inline-block"
            >
              View more destinations
            </Link>
          </div>
        </div>
      </section>

      {/* Tour Packages Promo */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10">
          Tour Packages
        </h2>
        <div className="grid md:grid-cols-3 gap-8 h-[500px] md:h-96">
          <div className="bg-[#8CA8BE] rounded-[2rem] p-10 flex flex-col justify-between text-white relative overflow-hidden group shadow-lg">
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                Affordable, customizable, and unforgettable adventures.
              </h3>
            </div>
            <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="rounded-[2rem] overflow-hidden relative group shadow-lg cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800&auto=format&fit=crop"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Island Hopper"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="bg-white/20 backdrop-blur-sm w-fit p-2 rounded-lg mb-2">
                <span className="text-white text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </span>
              </div>
              <h3 className="text-white text-2xl font-bold">
                Island Hopper Adventure
              </h3>
              <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                5 Days • Palawan • All Inclusive
              </p>
            </div>
          </div>
          <div className="rounded-[2rem] overflow-hidden relative group shadow-lg cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1505364372-e5ed08605777?q=80&w=800&auto=format&fit=crop"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Northern Highland"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-white text-2xl font-bold">
                Northern Highland Escape
              </h3>
              <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                4 Days • Sagada • Hiking
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
