import React, { useState, useEffect } from 'react';
import { Search, RefreshCw } from 'lucide-react';

const PhotoGallery = () => {
  const [photos, setPhotos] = useState([]);
  const [filteredPhotos, setFilteredPhotos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Categorias para buscar fotos diversificadas
  const categories = [
    'nature', 'landscape', 'city', 'beach', 'mountain', 
    'forest', 'sunset', 'ocean', 'desert', 'waterfall',
    'flowers', 'night', 'architecture', 'travel', 'sky'
  ];

  // Função para buscar fotos da API Unsplash
  const fetchPhotos = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const photoPromises = categories.slice(0, 12).map(async (category) => {
        const response = await fetch(
          `https://api.unsplash.com/photos/random?query=${category}&count=1&client_id=sTln3UXYzHOvGjOiYAjmsdnR7q9dbIkP_QD3earxZvY`,
          {
            headers: {
              'Accept-Version': 'v1'
            }
          }
        );
        
        if (!response.ok) {
          throw new Error('Erro ao buscar fotos');
        }
        
        const data = await response.json();
        const photo = Array.isArray(data) ? data[0] : data;
        
        return {
          id: photo.id,
          title: photo.description || photo.alt_description || category.charAt(0).toUpperCase() + category.slice(1),
          url: photo.urls.small,
          author: photo.user.name,
          category: category
        };
      });

      const fetchedPhotos = await Promise.all(photoPromises);
      setPhotos(fetchedPhotos);
      setFilteredPhotos(fetchedPhotos);
      setLoading(false);
    } catch (err) {
      console.error('Erro ao carregar fotos:', err);
      setError('Não foi possível carregar as fotos. Usando fotos de exemplo.');
      // Fallback para fotos estáticas
      loadFallbackPhotos();
    }
  };

  // Fotos de fallback caso a API falhe
  const loadFallbackPhotos = () => {
    const fallbackPhotos = [
      { id: 1, title: 'Montanha ao Pôr do Sol', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', category: 'nature' },
      { id: 2, title: 'Praia Tropical', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop', category: 'beach' },
      { id: 3, title: 'Cidade Noturna', url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=300&fit=crop', category: 'city' },
      { id: 4, title: 'Floresta Encantada', url: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=400&h=300&fit=crop', category: 'forest' },
      { id: 5, title: 'Cachoeira Natural', url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=400&h=300&fit=crop', category: 'waterfall' },
      { id: 6, title: 'Deserto Dourado', url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=300&fit=crop', category: 'desert' },
      { id: 7, title: 'Aurora Boreal', url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop', category: 'sky' },
      { id: 8, title: 'Lago Cristalino', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', category: 'nature' },
      { id: 9, title: 'Campo de Flores', url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=300&fit=crop', category: 'flowers' },
      { id: 10, title: 'Montanha Nevada', url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=300&fit=crop', category: 'mountain' },
      { id: 11, title: 'Pôr do Sol na Praia', url: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=400&h=300&fit=crop', category: 'sunset' },
      { id: 12, title: 'Trilha na Floresta', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop', category: 'forest' }
    ];
    
    setPhotos(fallbackPhotos);
    setFilteredPhotos(fallbackPhotos);
    setLoading(false);
  };

  // Carregar fotos ao montar o componente
  useEffect(() => {
    fetchPhotos(); // Agora usando a API do Unsplash com sua chave
  }, []);

  // Busca em tempo real
  useEffect(() => {
    const results = photos.filter(photo =>
      photo.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPhotos(results);
  }, [searchTerm, photos]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleRefresh = () => {
    fetchPhotos();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center tracking-tight">
            Galeria de Fotos
          </h1>
          <p className="text-center mt-2 text-blue-100 text-sm md:text-base">
            Explore nossa coleção de imagens incríveis do Unsplash
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Search Bar and Refresh Button */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex gap-2">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Pesquisar fotos por nome ou categoria..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full px-6 py-4 pr-14 rounded-full border-2 border-gray-300 focus:border-blue-500 focus:outline-none shadow-md transition-all duration-300 text-gray-700 placeholder-gray-400"
              />
              <button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                aria-label="Buscar"
              >
                <Search size={20} />
              </button>
            </div>
            <button
              onClick={handleRefresh}
              className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 shadow-lg flex items-center gap-2"
              aria-label="Recarregar fotos"
              title="Buscar novas fotos"
            >
              <RefreshCw size={20} />
            </button>
          </div>
          {searchTerm && (
            <p className="text-sm text-gray-600 mt-2 text-center">
              {filteredPhotos.length} foto(s) encontrada(s)
            </p>
          )}
          {error && (
            <div className="mt-2 text-center">
              <p className="text-sm text-amber-600 bg-amber-50 px-4 py-2 rounded-lg inline-block">
                ⚠️ {error}
              </p>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg">Carregando fotos incríveis...</p>
          </div>
        ) : (
          <>
            {/* Photo Grid */}
            {filteredPhotos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPhotos.map((photo) => (
                  <div
                    key={photo.id}
                    className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className="relative overflow-hidden aspect-w-4 aspect-h-3">
                      <img
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                      {photo.category && (
                        <span className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {photo.category}
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-center text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 truncate">
                        {photo.title}
                      </h3>
                      {photo.author && (
                        <p className="text-center text-xs text-gray-500 mt-1">
                          por {photo.author}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* No Results Message */
              <div className="text-center py-20">
                <div className="inline-block p-8 bg-white rounded-lg shadow-md">
                  <svg
                    className="mx-auto h-24 w-24 text-gray-400 mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                    Nenhuma foto encontrada
                  </h3>
                  <p className="text-gray-500">
                    Tente pesquisar com outras palavras-chave
                  </p>
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all duration-300"
                    >
                      Limpar busca
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-sm md:text-base">
              © 2026 Galeria de Fotos. Todos os direitos reservados.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Desenvolvido com ❤️ usando React, Tailwind CSS e Unsplash API
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PhotoGallery;