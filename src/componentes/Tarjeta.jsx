const Tarjeta = ({ titulo, contenido, raiting, poster }) => {
  const imageBaseUrl = "https://image.tmdb.org/t/p/w780"
  
  return (
    <div className="cursor-pointer bg-black/90 border-2 border-green-500 p-4 shadow-xl hover:shadow-2xl hover:shadow-green-500/50 hover:scale-105 transition-all duration-300 max-w-1/4 min-w-1/4 flex- group relative overflow-hidden">
      <h2 className="text-xl font-bold mb-2 text-green-400">{titulo}</h2>
      {poster ? (
        <img 
          src={`${imageBaseUrl}${poster}`} 
          alt={titulo}
          className="w-full h-80 object-cover mb-3 border border-green-600"
        />
      ) : (
        <div className="w-full h-80 bg-gray-800 border border-green-600  mb-3 flex items-center justify-center">
          <span className="text-green-400">🎬 Sin imagen</span>
        </div>
      )}
      

      <div className="flex items-center justify-between mb-2">
        <p className="text-green-400 font-semibold flex items-center">
          <span className="text-yellow-400 mr-1"></span>
          {raiting ? raiting.toFixed(1) : 'N/A'}
        </p>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4 rounded-xl">
        <h3 className="text-green-400 font-bold text-lg mb-2">{titulo}</h3>
        <p className="text-gray-200 text-sm mb-3 max-h-32 overflow-y-auto">{contenido}</p>
        <div className="flex items-center justify-between">
          <p className="text-green-400 font-semibold flex items-center">
            <span className="text-white mr-1"></span>
            {raiting ? raiting.toFixed(1) : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Tarjeta;