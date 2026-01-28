function Hero() {
  return (
    <section className="py-20 px-6 text-center bg-gradient-to-b from-indigo-950/30 to-zinc-950">
      <div className="max-w-4xl mx-auto">
        <span className="text-indigo-400 font-bold tracking-widest text-xs uppercase mb-4 block">
          Avalie, Organize, Escute
        </span>
        <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-none text-white">
          Sua trilha sonora, <br />
          <span className="text-indigo-500">suas notas.</span>
        </h2>
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          O MusicScore é a sua cartela pessoal de álbuns. Descubra novos discos, organize sua coleção e dê notas de 0 a 10 para os seus favoritos.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-indigo-500/20 text-lg">
            Começar Coleção
          </button>
          <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-full font-bold transition-all border border-zinc-700 text-lg">
            Ver Rankings
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;