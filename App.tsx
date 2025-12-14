import React, { useState } from 'react';
import { ViewState, Sport } from './types';
import { SPORTS_DATA } from './constants';
import SportCard from './components/SportCard';
import AiSensei from './components/AiSensei';
import { ChevronLeft, Info, Menu, X, Youtube, Flame, Dumbbell } from 'lucide-react';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>(ViewState.HOME);
  const [activeSport, setActiveSport] = useState<Sport | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [filter, setFilter] = useState<'All' | 'Martial Arts' | 'Team Sports' | 'Outdoor Games'>('All');

  const handleSportClick = (sport: Sport) => {
    setActiveSport(sport);
    setViewState(ViewState.DETAIL);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setViewState(ViewState.HOME);
    setActiveSport(null);
  };

  const filteredSports = filter === 'All' 
    ? SPORTS_DATA 
    : SPORTS_DATA.filter(s => s.category === filter);

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517466787929-bc90951d6db0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1.5 mb-4 bg-orange-500/20 border border-orange-500/50 backdrop-blur-sm rounded-full">
            <span className="text-orange-400 font-bold tracking-widest text-xs uppercase">Find Your Discipline</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            Master the Art of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Movement</span>
          </h1>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto font-light">
            Explore Kung Fu, Football, Dim Mak and more. Learn techniques, history, and visualize moves with our AI Sensei.
          </p>
          <button 
            onClick={() => {
                const el = document.getElementById('browse-sports');
                el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition-all shadow-lg hover:shadow-white/20 transform hover:-translate-y-1"
          >
            Start Learning
          </button>
        </div>
      </section>

      {/* Filters */}
      <section id="browse-sports" className="py-10 px-4 max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {['All', 'Martial Arts', 'Team Sports', 'Outdoor Games'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === cat 
                  ? 'bg-slate-900 text-white shadow-lg scale-105' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSports.map(sport => (
            <SportCard key={sport.id} sport={sport} onClick={handleSportClick} />
          ))}
        </div>

        {filteredSports.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <p>No sports found in this category yet.</p>
          </div>
        )}
      </section>
    </>
  );

  const renderDetail = () => {
    if (!activeSport) return null;
    return (
      <div className="animate-fade-in">
        {/* Detail Header */}
        <div className="relative h-[40vh] min-h-[300px]">
           <img 
            src={activeSport.imageUrl} 
            alt={activeSport.name} 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
          
          <div className="absolute top-4 left-4 z-20">
             <button 
                onClick={handleBack}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full transition-all border border-white/20"
             >
                <ChevronLeft className="w-5 h-5" />
                Back to Sports
             </button>
          </div>

          <div className="absolute bottom-0 left-0 w-full p-8 z-10">
             <div className="max-w-7xl mx-auto">
                <span className="text-blue-400 font-bold uppercase tracking-wider text-sm mb-2 block">{activeSport.category}</span>
                <h1 className="text-5xl font-bold text-white mb-4">{activeSport.name}</h1>
                <div className="flex gap-4 text-white/80 text-sm">
                    <span className="flex items-center gap-1"><Flame className="w-4 h-4 text-orange-500" /> {activeSport.difficulty} Level</span>
                    <span className="flex items-center gap-1"><Dumbbell className="w-4 h-4 text-green-500" /> Physical</span>
                </div>
             </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-12">
                <section>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Info className="w-6 h-6 text-blue-600" />
                        About {activeSport.name}
                    </h2>
                    <p className="text-slate-700 text-lg leading-relaxed bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        {activeSport.description}
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">History & Origins</h2>
                    <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-blue-600">
                        <p className="text-slate-700 leading-relaxed italic">
                            "{activeSport.history}"
                        </p>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Basic Moves & Techniques</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeSport.basicMoves.map((move, idx) => (
                            <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:border-blue-400 transition-colors flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg">
                                    {idx + 1}
                                </div>
                                <span className="font-semibold text-slate-800">{move}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-4 bg-yellow-50 text-yellow-800 rounded-xl text-sm flex gap-3">
                        <div className="shrink-0 pt-1">⚠️</div>
                        <p>Always practice in a safe environment. Martial arts techniques like Dim Mak should be treated with extreme caution and respect for safety.</p>
                    </div>
                </section>
            </div>

            {/* Right Sidebar (AI Coach) */}
            <div className="lg:col-span-1">
                <div className="sticky top-24">
                   <div className="mb-4">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Sensei Assistant</h2>
                        <p className="text-slate-500 text-sm">Ask questions or request a visual of a specific move.</p>
                   </div>
                   <AiSensei sportName={activeSport.name} />
                </div>
            </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center cursor-pointer" onClick={handleBack}>
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center mr-2">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">MasteryHub</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={handleBack} className="text-slate-600 hover:text-slate-900 font-medium">Browse</button>
              <a href="#" className="text-slate-600 hover:text-slate-900 font-medium">Coaches</a>
              <a href="#" className="text-slate-600 hover:text-slate-900 font-medium">About</a>
              <button className="px-5 py-2 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-colors">
                Sign In
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-900">
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-4">
            <button onClick={() => { handleBack(); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2 text-slate-600 font-medium">Browse Sports</button>
            <a href="#" className="block py-2 text-slate-600 font-medium">Coaches</a>
            <a href="#" className="block py-2 text-slate-600 font-medium">About</a>
          </div>
        )}
      </nav>

      <main>
        {viewState === ViewState.HOME ? renderHome() : renderDetail()}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
                <h2 className="text-white text-2xl font-bold mb-4">MasteryHub</h2>
                <p className="max-w-md">The ultimate destination to learn outdoor games and martial arts. Connect with knowledge, visualize techniques, and master your body.</p>
            </div>
            <div>
                <h3 className="text-white font-bold mb-4">Categories</h3>
                <ul className="space-y-2">
                    <li><button onClick={() => setFilter('Martial Arts')} className="hover:text-white">Martial Arts</button></li>
                    <li><button onClick={() => setFilter('Team Sports')} className="hover:text-white">Team Sports</button></li>
                    <li><button onClick={() => setFilter('Outdoor Games')} className="hover:text-white">Outdoor Games</button></li>
                </ul>
            </div>
            <div>
                 <h3 className="text-white font-bold mb-4">Legal</h3>
                 <ul className="space-y-2">
                    <li>Privacy Policy</li>
                    <li>Terms of Service</li>
                    <li>Safety Disclaimer</li>
                 </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-center">
            &copy; 2024 MasteryHub. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;