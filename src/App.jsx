import { useEffect, useState } from "react"
import { consultar } from "../api/api"
import Tarjeta from "./componentes/Tarjeta"
import Contenedor from "./componentes/Contenedor"

function App() {
  const [peliculas, setPeliculas] = useState([]);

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
  useEffect(() => {
    const fetchPeliculas = async () => {
      const resultados = await consultar();
    };

    fetchPeliculas();
  }, []);

  return (
    <div className="bg-black flex flex-row flex-wrap justify-center min-h-screen">
      <h1 className="text-white">Películas Populares</h1>
      <Contenedor>
        {peliculas.map(pelicula => (
          <Tarjeta titulo={pelicula.title} contenido={pelicula.overview} poster={pelicula.poster_path} raiting={pelicula.vote_average} />
        ))}
      </Contenedor>
    </div>
  )
}


export default App



// const url = import.meta.env.VITE_URL;
// const apiKey = import.meta.env.VITE_API_KEY;
// const config = { method: 'GET' };
// heraders: { 'Content-Type': 'application/json' }