const { useState, useEffect, useMemo } = React;

// --- Icon Components ---
const HeartIcon = ({ filled = false, onClick }) => (
  <svg onClick={onClick} className={`w-6 h-6 cursor-pointer transition-colors ${filled ? 'text-red-500 fill-current' : 'text-oliveLight hover:text-olive'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill={filled ? "currentColor" : "none"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const ChefHatIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"></path>
    <line x1="6" x2="18" y1="17" y2="17"></line>
  </svg>
);

const FilterIcon = () => (
  <svg className="w-5 h-5 inline-block mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
  </svg>
);

const InfoIcon = () => (
  <svg className="w-4 h-4 inline-block mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" x2="12" y1="16" y2="12"></line>
    <line x1="12" x2="12.01" y1="8" y2="8"></line>
  </svg>
);

// --- Window Timer Component ---
const EatingWindowTimer = () => {
  const [timeLeft, setTimeLeft] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      const currentSecs = hours * 3600 + minutes * 60 + seconds;
      const startSecs = 13 * 3600; // 1:00 PM (13:00)
      const endSecs = 19 * 3600;   // 7:00 PM (19:00)

      if (currentSecs >= startSecs && currentSecs < endSecs) {
        setIsOpen(true);
        const diff = endSecs - currentSecs;
        const h = Math.floor(diff / 3600);
        const m = Math.floor((diff % 3600) / 60);
        setTimeLeft(`${h}h ${m}m`);
      } else {
        setIsOpen(false);
        let diff = 0;
        if (currentSecs < startSecs) {
          diff = startSecs - currentSecs;
        } else {
          diff = (24 * 3600 - currentSecs) + startSecs;
        }
        const h = Math.floor(diff / 3600);
        const m = Math.floor((diff % 3600) / 60);
        setTimeLeft(`${h}h ${m}m`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`p-5 rounded-2xl shadow-md flex items-center justify-between mb-8 transition-colors ${isOpen ? 'bg-olive text-white' : 'bg-[#fff5f5] text-red-800 border-2 border-red-100'}`}>
      <div className="pr-4">
        <h2 className="text-lg font-bold flex items-center">
          <ClockIcon /> <span className="ml-2">Ventana de Ingesta</span>
        </h2>
        <p className={`text-sm mt-1.5 ${isOpen ? 'font-medium text-cream' : 'font-semibold'}`}>
          {isOpen ? '¡Abierta! Recuerda combinar siempre Proteína + Fibra.' : 'CERRADA. Sólo infusiones (Agua, Mate, Té, Café no torrado, Caldo).'}
        </p>
      </div>
      <div className="text-right flex-shrink-0">
        <span className="block text-3xl font-black tabular-nums">{timeLeft}</span>
        <span className="text-xs font-bold uppercase tracking-wider opacity-80">{isOpen ? 'Para Cerrar' : 'Para Abrir'}</span>
      </div>
    </div>
  );
};

// --- Recipe Card Component ---
const RecipeCard = ({ recipe, isFavorite, toggleFavorite }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-creamDark overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative h-56">
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="absolute top-4 right-4 bg-white/95 p-2 rounded-full shadow-sm backdrop-blur-md">
          <HeartIcon filled={isFavorite} onClick={() => toggleFavorite(recipe.id)} />
        </div>
        
        {recipe.resistantStarch && (
          <div className="absolute bottom-4 left-4 right-4 bg-blue-600/95 backdrop-blur-sm text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg flex items-center">
            <InfoIcon /> <span>Técnica Almidón Resistente: Enfriar receta 8hs antes.</span>
          </div>
        )}
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="text-xs font-extrabold text-oliveLight uppercase tracking-widest mb-2">{recipe.category}</div>
        <h3 className="text-xl font-bold text-gray-900 leading-tight mb-4">{recipe.title}</h3>
        
        <div className="mt-auto space-y-3">
          <div className="bg-cream rounded-xl p-4 text-sm border border-olive/20 flex flex-col gap-2">
            <div className="flex items-start">
              <strong className="text-oliveDark w-20 flex-shrink-0">Proteína:</strong> 
              <span className="text-gray-700 font-medium">{recipe.protein}</span>
            </div>
            <div className="flex items-start">
              <strong className="text-oliveDark w-20 flex-shrink-0">Fibra:</strong> 
              <span className="text-gray-700 font-medium">{recipe.fiber}</span>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-olive/10 to-olive/5 p-4 rounded-xl text-sm text-oliveDark flex items-start">
            <div className="mt-0.5 mr-3 text-olive"><ChefHatIcon /></div>
            <p className="font-medium leading-relaxed"><strong>Tip del Chef:</strong> {recipe.chefTip}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---
const App = () => {
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    const saved = localStorage.getItem('mikaFavorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const newFavs = prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id];
      localStorage.setItem('mikaFavorites', JSON.stringify(newFavs));
      return newFavs;
    });
  };

  const categories = ['Todos', 'Desayuno', 'Almuerzo', 'Merienda', 'Cena', 'Snacks', 'Favoritos'];

  const filteredRecipes = useMemo(() => {
    return window.recipesData.filter(recipe => {
      // Tab filter
      if (activeTab === 'Favoritos' && !favorites.includes(recipe.id)) return false;
      if (activeTab !== 'Todos' && activeTab !== 'Favoritos' && recipe.category !== activeTab) return false;
      
      // Ingredient filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesIng = recipe.ingredients.some(ing => ing.toLowerCase().includes(query));
        const matchesTitle = recipe.title.toLowerCase().includes(query);
        if (!matchesIng && !matchesTitle) return false;
      }
      
      return true;
    });
  }, [activeTab, searchQuery, favorites]);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-cream/30 shadow-2xl relative md:max-w-3xl lg:max-w-5xl xl:max-w-6xl pb-12">
      {/* Header */}
      <header className="bg-olive p-8 rounded-b-[40px] shadow-xl relative z-10 text-center">
        <h1 className="text-3xl lg:text-4xl font-black text-cream tracking-tight mb-2">Recetario Nutricional</h1>
        <p className="text-oliveLight font-semibold text-cream/90 flex justify-center items-center text-sm lg:text-base tracking-wide uppercase">
          Tratamiento 6 Meses <HeartIcon filled={true} /> Mika
        </p>
      </header>

      <main className="px-4 md:px-8 lg:px-12 -mt-6 pt-12">
        <EatingWindowTimer />

        {/* Smart Filter */}
        <div className="mb-10 bg-white p-2 rounded-full shadow-lg flex items-center border-2 border-transparent focus-within:border-olive transition-colors ring-4 ring-white/50">
          <div className="pl-5 text-olive">
            <FilterIcon />
          </div>
          <input 
            type="text" 
            placeholder="Tengo este ingrediente... (Ej: Pollo, Huevo)" 
            className="w-full py-4 px-4 outline-none text-gray-700 bg-transparent rounded-full font-medium placeholder-gray-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="pr-5 text-gray-400 hover:text-gray-600 font-bold text-xl">✕</button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto pb-6 mb-4 hide-scrollbar space-x-3 snap-x">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`snap-center whitespace-nowrap px-6 py-3 rounded-full font-bold transition-all shadow-sm
                ${activeTab === cat 
                  ? 'bg-olive text-white shadow-lg transform scale-[1.03] ring-2 ring-olive/50 ring-offset-2 ring-offset-cream' 
                  : 'bg-white text-olive border-2 border-transparent hover:border-olive/20 hover:bg-olive/5'
                }`}
            >
              {cat === 'Favoritos' ? '❤️ Favoritos' : cat}
            </button>
          ))}
        </div>

        {/* Recipe Grid */}
        <div className="mt-4">
          <h2 className="text-2xl font-black text-oliveDark mb-6 px-1">
            {activeTab === 'Todos' ? 'Todas las Recetas' : activeTab} 
            <span className="text-gray-400 text-base font-semibold ml-2">({filteredRecipes.length})</span>
          </h2>
          
          {filteredRecipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRecipes.map(recipe => (
                <RecipeCard 
                  key={recipe.id} 
                  recipe={recipe} 
                  isFavorite={favorites.includes(recipe.id)}
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-[40px] border border-creamDark mt-6 shadow-sm">
              <div className="text-6xl mb-6">🍽️</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No hay nada por aquí</h3>
              <p className="text-gray-500 max-w-sm mx-auto font-medium">
                Prueba buscando otro ingrediente o asegúrate de que esté en la lista de permitidos.
              </p>
            </div>
          )}
        </div>
      </main>
      
      {/* Footer Instructions */}
      <footer className="mt-20 text-center text-sm font-medium text-oliveLight/70 px-6">
        <p>Regla de Oro: Proteína + Fibra en cada comida.</p>
        <p className="mt-1">Prohibidos: Azúcar, harinas blancas, jugos, gaseosas, papa, batata y choclo. Cafe y Te negro.</p>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        body {
          -webkit-tap-highlight-color: transparent;
        }
      `}} />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
