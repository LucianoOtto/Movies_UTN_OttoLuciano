

  /*useEffect(() => {
    const url = import.meta.env.VITE_URL;
    const apiKey = import.meta.env.VITE_API_KEY;
    const config = {
      method: 'GET' ,
      headers: {
        'content-type': "application/json",
        authorization: `Bearer ${apiKey}`
      }
    }
    fetch(url, config)
      .then(res => res.json())
      .then((data))
  }, []);
*/
import { useState, useEffect } from 'react';
import Contenedor from './componentes/Contenedor';
import Tarjeta from './componentes/Tarjeta';
import { obtenerPeliculasPopulares } from '../api/api.js';

function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [peliculasFiltradas, setPeliculasFiltradas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    const fetchPeliculas = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const peliculasData = await obtenerPeliculasPopulares()
        setPeliculas(peliculasData)
        setPeliculasFiltradas(peliculasData)
        
      } catch (error) {
        console.error('Error al cargar películas:', error)
        setError('Error al cargar las películas. Intenta de nuevo más tarde.')
      } finally {
        setLoading(false)
      }
    }

    fetchPeliculas()
  }, [])

  useEffect(() => {
    if (busqueda.trim() === '') {
      setPeliculasFiltradas(peliculas)
    } else {
      const filtradas = peliculas.filter(pelicula => 
        pelicula.title.toLowerCase().includes(busqueda.toLowerCase())
      );
      setPeliculasFiltradas(filtradas)
    }
  }, [busqueda, peliculas])

  const manejarBusqueda = (e) => {
    setBusqueda(e.target.value)
  }

  if (error) {
    return (
      <div className="bg-black min-h-screen p-4 flex items-center justify-end">
        <div className="text-center">
          <h2 className="text-red-400 text-2xl mb-4">Error</h2>
          <p className="text-white">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-black min-h-screen p-4">
      <div className='flex flex-row justify-center items-center '>
      <h1 className="text-green-400 text-4xl font-bold text-center mb-8">Disney-</h1>
      
  
      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder=""
            value={busqueda}
            onChange={manejarBusqueda}
            className="w-full px-4 py-3 pl-10 bg-gray-800 border-2 border-green-500 text-whitefocus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <span className="text-green-400">🔍</span>
          </div>
        </div>
      </div>
      </div>

      <Contenedor>
        {loading ? (
          <div className="text-green-400 text-center col-span-full">
            <p className="text-xl">Cargando películas...</p>
          </div>
        ) : peliculasFiltradas && peliculasFiltradas.length > 0 ? (
          peliculasFiltradas.map((pelicula, index) => (
            <Tarjeta 
              key={pelicula.id || index}
              titulo={pelicula.title} 
              contenido={pelicula.overview} 
              poster={pelicula.poster_path} 
              raiting={pelicula.vote_average} 
            />
          ))
        ) : busqueda ? (
          <div className="text-green-400 text-center col-span-full">
            <p className="text-xl">No se encontraron películas para "{busqueda}"</p>
          </div>
        ) : (
          <div className="text-green-400 text-center col-span-full">
            <p className="text-xl">No se encontraron películas</p>
          </div>
        )}
      </Contenedor>
    </div>
  );
}

export default App;