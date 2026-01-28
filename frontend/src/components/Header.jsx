function Header({ onSearch }) {
  return (
    <header className="bg-zinc-900/50 backdrop-blur-md border-b border-zinc-800 p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-black tracking-tighter text-indigo-500">
          MUSIC<span className="text-white">SCORE</span> 🎧
        </h1>
        
        <input 
          type="text" 
          placeholder="Pesquisar álbuns..." 
          onChange={(e) => onSearch(e.target.value)} 
          className="bg-zinc-800 border border-zinc-700 rounded-full px-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all w-48 md:w-64"
        />
      </div>
    </header>
  );
}

export default Header;