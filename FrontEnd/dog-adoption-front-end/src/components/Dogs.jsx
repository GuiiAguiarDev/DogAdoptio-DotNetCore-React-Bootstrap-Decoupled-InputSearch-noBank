import React, { useState } from 'react'
import "./Dogs.css"
import Thor from "../assets/dog-thor.jpg"
import Bob from "../assets/dog-bob.jpg"
import Amora from "../assets/dog-amora.jpg"
import Luna from "../assets/dog-luna.jpg"
import Rex from "../assets/dog-rex.jpg"
import Bela from "../assets/dog-bela.jpg"
import Pacoca from "../assets/dog-pacoca.jpg"
import Afonso from "../assets/dog-afonso.jpg"
import Nav from './Nav'
import Footer from './Footer'

const Dogs = () => {


    //Buscar os cachorros no site
    const [search, setSearch] = useState("");
    const [searchDog, setSearchDog] = useState("");


    //Criando Array para busca dos Cachorros
    //Como nao estamos usando banco de dados, temos que fazer array
    //com as informações existentes e o que queremos
    const dogs = [
      {name:"Thor",
       breed: "Labrador",
       age:"5 anos",
       status:"Cadastrado e vacinado",
       description:"Muito dócil, brincalhão e amigável com outros animais",
       image:Thor
      },



        {name:"Bob",
       breed: "Pastor Alemão",
       age:"4 anos",
       status:"Cadastrado e vacinado",
       description:"Leal, tranquilo e amigável",
       image:Bob
      },


      
        {name:"Amora",
       breed: "Poodle ",
       age:"2 anos",
       status:"Cadastrado e vacinado",
       description:"Amorosa, brincalhona e muito companheira",
       image:Amora
      },


         {name:"Luna",
       breed: "Maltês ",
       age:"1 anos",
       status:"Cadastrado e vacinado",
       description:"Meiga, tranquila e excelente companhia",
       image:Luna
      },


      
         {name:"Rex",
       breed: "Husky ",
       age:"2 anos",
       status:"Cadastrado e vacinado",
       description:"Inteligente, aventureiro e companheiro",
       image:Rex
      },




             {name:"Bela",
       breed: "Rottweiler  ",
       age:"3 anos",
       status:"Cadastrado e vacinado",
       description:"Protetora, leal e muito carinhosa",
       image:Bela
      },



      
             {name:"Afonso",
       breed: "Salsicha  ",
       age:"10 anos",
       status:"Cadastrado e vacinado",
       description:"Inteligente, leal e sociável",
       image:Afonso
      },





      
             {name:"Paçoca",
       breed: "Golden  ",
       age:"8 anos",
       status:"Cadastrado e vacinado",
       description:"Inteligente, leal e sociável",
       image:Pacoca
      },






    
    ]

    //Função da botão Search(Buscar dogs)
    const handleSearch=()=>{
      setSearchDog(search);
    }

  
    //Quando clicar filtrar e trazer só o que eu quero, no caso o nome que eu escrevi (pela raça)
    const filterDogs = searchDog === "" ? dogs : dogs.filter(dog => dog.breed.toLowerCase().includes(searchDog.toLowerCase()));
 



/*--------------------------------------------------------------------- */
  //Vamos criar um variavel para fazer um if com nosso Css, pois quando eu fizer a busca
  //caso venha um resultado só ou dois ou três eu nao quero que mostre o resultado com os card ficando
  //centralizado ou around e etc, quero que venha como start ou seja do lado esquerdo para o direito
  //quando for 4 resultados ai sim fica around

  /*Quiser fazer com uma regra mesmo*/

  const justifyResultCardClass =
  filterDogs.length <= 3 
  ? "justify-content-start"
  : "justify-content-around";

   const marginResultCardClass =
  filterDogs.length <= 3 
  ? "me-4 ms-4"
  : "none";
  

  /*Quiser fazer com mais de uma regra exemplo abaixo*/
 /* const justifyResultCardClass = filterDogs.length === 4
  ? "justify-content-around"
  : filterDogs.length > 4
  ? "justify-content-between"
  :"justify-content-center";
*/

/*--------------------------------------------------------------------- */


/*Pega o que o usuario digitou no input para gente fazer o filter e tambem
serve para quando a gente apagar o campo input de busca todo ele mostrar todos os cards
lembrando de nao esquecer de chamar no input no onChange a função com nome abaixo
handleInputChange */
const handleInputChange = (e)=>{
  const value = e.target.value;

  setSearch(value);

  if(value ===""){
    setSearchDog("");
  }
}


    

  return (
    <div>
<Nav />


{/*Seach campode busca de cahorro input e botton*/}
<div className='col-12 d-flex ms-4 mt-3'>
<div className='me-2'>
<input className='inputSearch p-1' type='text' placeholder='Digite a raça do cachorro' value={search} onChange={handleInputChange}/>
</div>
<div className='ms-2'>
<button className='button btn btn-info  btn-md'  onClick={handleSearch}>Buscar</button>
</div>
</div>
{/*Seach campode busca de cahorro input e botton*/}


<div className={`d-flex flex-wrap ${justifyResultCardClass} mt-5 mb-5 button`}>


{filterDogs.map(dog => (

<div className={`card ${marginResultCardClass}`} key={dog.name}  >
    <p className='text-uppercase bg-white text-black dogTextadoptionTop mt-1'>Adote Adote Adote Adote Adote</p>
    <div className='borderAroundDogImg'>
  <img src={dog.image} className="card-img-top teste" alt="..."/>
  </div>
  <div className="card-body">
    <h5 className='dogName text-black fw-bolder fst-italic'>{dog.name}</h5>
    <p className="dogText mb-2 p-2">{dog.breed} <span className='text-white'>|</span> {dog.age} <span className='text-white'>|</span> {dog.status} <span className='text-white'>|</span> {dog.description}</p>
  </div>
      <p className='text-uppercase bg-white text-black dogTextadoptionBottom'>Adote Adote Adote Adote Adote</p>

</div>



))

}

</div>



<Footer />


    </div>
  )
}

export default Dogs