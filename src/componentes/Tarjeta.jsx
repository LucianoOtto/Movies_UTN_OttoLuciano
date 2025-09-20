const Tarjeta = ({ titulo, contenido, raiting, poster }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-300 hover:shadow-blue-500">
      <h2 className="text-xl font-bold mb-2">{titulo}</h2>
      <img src={poster} alt={titulo} />
      <p className="">{contenido}</p>
      <p className="">Rating: {raiting}</p>
    </div>
  );
};

export default Tarjeta;
