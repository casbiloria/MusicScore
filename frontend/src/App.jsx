import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AlbumCard from './components/AlbumCard';

function App() {
  const [albums, setAlbums] = useState([]);
  const [search, setSearch] = useState(''); 

  const fetchAlbums = async (query) => {
    if (!query) return;
    try {
      const response = await fetch(`https://itunes.apple.com/search?term=${query}&entity=album&limit=10`);
      const data = await response.json();
      setAlbums(data.results);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (search) {
      fetchAlbums(search);
    }
  }, [search]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Header onSearch={setSearch} />
      
      {!search && <Hero />}

      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-8 text-white">
          {search ? `Resultados para "${search}"` : "Álbuns em Destaque"}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {albums.length > 0 ? (
            albums.map((album) => (
              <AlbumCard 
                key={album.collectionId}
                title={album.collectionName}
                artist={album.artistName}
                rating="-" 
                coverUrl={album.artworkUrl100.replace('100x100bb', '600x600bb')} 
              />
            ))
          ) : (
            <p className="text-zinc-500 col-span-full text-center py-10">
              {search ? "Nenhum álbum encontrado." : "Use a barra de busca para encontrar seus discos favoritos."}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;