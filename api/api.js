export async function consultar() {
  
    const url = import.meta.env.VITE_URL;
    const apiKey = import.meta.env.VITE_API_KEY;

        const response = await fetch(`${url}?api_key=${apiKey}&language=es-ES&page=1`);
       
        const result = await response.json();
        console.log(result)
        return
   
  
}
