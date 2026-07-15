import { useState, useEffect } from "react";
import "./App.css";

import pupusas from "./assets/pupusas.jpg";

import FormularioReceta from "./components/FormularioReceta";
import TarjetaReceta from "./components/TarjetaReceta";

import { obtenerRecetasAPI } from "./api/recetasAPI";


function App() {


  const recetasIniciales = [
    {
      id: 1,
      nombre: "Pupusas salvadoreñas",
      descripcion: "Deliciosas pupusas de queso y frijol.",
      imagen: pupusas
    },
    {
      id: 2,
      nombre: "Pizza casera",
      descripcion: "Pizza preparada con masa fresca y queso.",
      imagen:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591"
    },
    {
      id: 3,
      nombre: "Hamburguesa",
      descripcion: "Hamburguesa con carne y vegetales.",
      imagen:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
    }
  ];



  const [recetas, setRecetas] = useState(() => {

    const guardadas = localStorage.getItem("recetas");


    return guardadas
      ? JSON.parse(guardadas)
      : recetasIniciales;

  });



  const [receta, setReceta] = useState({

    id:null,
    nombre:"",
    descripcion:"",
    imagen:""

  });



  const [editando,setEditando] = useState(false);



  // ============================
  // CONSUMO API REST
  // ============================

  useEffect(()=>{


    const cargarAPI = async()=>{


      const datosAPI = await obtenerRecetasAPI();


      setRecetas((actuales)=>{


        const idsExistentes = actuales.map(
          receta=>receta.id
        );


        const nuevas = datosAPI.filter(
          receta=>!idsExistentes.includes(receta.id)
        );


        return [
          ...actuales,
          ...nuevas
        ];

      });


    };


    cargarAPI();


  },[]);




  // ============================
  // GUARDADO PERMANENTE
  // ============================


  useEffect(()=>{


    localStorage.setItem(
      "recetas",
      JSON.stringify(recetas)
    );


  },[recetas]);





  const manejarCambio=(e)=>{


    setReceta({

      ...receta,

      [e.target.name]:
      e.target.value

    });


  };





  const guardarReceta=(e)=>{


    e.preventDefault();



    if(

      receta.nombre.trim()==="" ||

      receta.descripcion.trim()==="" ||

      receta.imagen.trim()===""

    ){

      alert("Complete todos los campos");

      return;

    }




    if(editando){



      setRecetas(

        recetas.map((item)=>

          item.id===receta.id
          ? receta
          : item

        )

      );



    }else{


      const nueva={

        ...receta,

        id:Date.now()

      };



      setRecetas([

        ...recetas,

        nueva

      ]);


    }



    limpiarFormulario();


  };







  const editarReceta=(recetaSeleccionada)=>{


    setReceta(recetaSeleccionada);

    setEditando(true);


  };






  const eliminarReceta=(id)=>{


    if(window.confirm("¿Desea eliminar esta receta?")){


      setRecetas(

        recetas.filter(
          item=>item.id!==id
        )

      );


    }


  };






  const limpiarFormulario=()=>{


    setReceta({

      id:null,

      nombre:"",

      descripcion:"",

      imagen:""

    });


    setEditando(false);


  };






  return(


    <div className="container">


      <h1>
        🍳 Cook Book React CRUD + API REST
      </h1>



      <FormularioReceta

        receta={receta}

        manejarCambio={manejarCambio}

        guardarReceta={guardarReceta}

        editando={editando}

        limpiarFormulario={limpiarFormulario}

      />



      <div className="recetas">


        {
          recetas.map((item)=>(


            <TarjetaReceta

              key={item.id}

              receta={item}

              editarReceta={editarReceta}

              eliminarReceta={eliminarReceta}

            />


          ))
        }



      </div>


    </div>


  );


}


export default App;