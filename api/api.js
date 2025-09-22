const BASE_URL = 'https://api.themoviedb.org/3';
const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjY2Y4NzA4N2I5MTA0MmY5YTQ5YzE5ODUyYTA1MDJhZSIsIm5iZiI6MTc1Nzk4MzYyNC45Niwic3ViIjoiNjhjOGIzODg0ODI0ZGI5N2EyMGMxMTQ3Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.wxSwylVs9nn7y0RamLGY0mYBW9jR_tAMgpsH5Q0SlVk';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${BEARER_TOKEN}`
  }
};

export async function obtenerPeliculasPopulares() {
  try {
    const response = await fetch(`${BASE_URL}/movie/popular?language=es-ES`, options);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Películas populares:', data);
    return data.results;
  } catch (error) {
    console.error('Error al obtener películas populares:', error);
    throw error;
  }
}

export async function obtenerPeliculasTopRated() {
  try {
    const response = await fetch(`${BASE_URL}/movie/top_rated?language=es-ES`, options);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error al obtener películas top rated:', error);
    throw error;
  }
}


export async function buscarPeliculas(query) {
  try {
    const response = await fetch(`${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=es-ES`, options); 
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error al buscar películas:', error);
    throw error;
  }
}


export async function obtenerDetallePelicula(movieId) {
  try {
    const response = await fetch(`${BASE_URL}/movie/${movieId}?language=es-ES`, options);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error al obtener detalle de película:', error);
    throw error;
  }
}

export async function consultarTMDB(endpoint) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, options);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error en consulta TMDB:', error);
    throw error;
  }
}