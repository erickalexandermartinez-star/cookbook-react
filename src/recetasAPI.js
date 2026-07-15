const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";


export const obtenerRecetasAPI = async () => {

    try {

        const respuesta = await fetch(API_URL);

        const datos = await respuesta.json();


        return datos.meals.map((comida) => ({

            id: comida.idMeal,
            nombre: comida.strMeal,
            descripcion: comida.strInstructions.substring(0,100) + "...",
            imagen: comida.strMealThumb

        }));


    } catch (error) {

        console.log("Error consumiendo API", error);

        return [];

    }

};