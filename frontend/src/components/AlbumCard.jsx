function AlbumCard({ title, artist, rating, coverUrl }) {
  return (
    <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-indigo-500 transition-all group cursor-pointer w-full">
      {/* Capa do Álbum */}
      <div className="aspect-square bg-zinc-800 overflow-hidden">
        <img 
          src={coverUrl || "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=500&auto=format&fit=crop"} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      
      {/* Informações */}
      <div className="p-4">
        <h3 className="font-bold text-lg truncate text-white">{title}</h3>
        <p className="text-zinc-400 text-sm mb-4">{artist}</p>
        
        <div className="flex justify-between items-center">
          <span className="bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded text-xs font-bold border border-indigo-500/20">
            ⭐ {rating}/10
          </span>
          <button className="text-zinc-500 hover:text-indigo-400 text-xs font-medium transition-colors">
            Ver detalhes
          </button>
        </div>
      </div>
    </div>
  );
}

export default AlbumCard;