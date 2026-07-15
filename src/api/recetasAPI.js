const API_URL =
"https://www.themealdb.com/api/json/v1/1/search.php?s=";


// Función para consumir la API REST
export const obtenerRecetasAPI = async () => {

    try {

        const respuesta = await fetch(API_URL);


        const datos = await respuesta.json();


        // Convertimos los datos de la API al formato de nuestra aplicación
        return (datos.meals || []).map((comida) => ({

            id: comida.idMeal,

            nombre: comida.strMeal,

            descripcion:
            comida.strInstructions.substring(0, 120) + "...",

            imagen: comida.strMealThumb

        }));


    } catch (error) {


        console.error(
            "Error al consumir la API:",
            error
        );


        return [];

    }

}; 
