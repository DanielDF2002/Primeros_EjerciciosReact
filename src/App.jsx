import './App.css'
import Botoncito from './components/Botoncito/Botoncito'

import Card from './components/Card/Card'

function App() {

  return (
    <>
      <Botoncito/>
      <Botoncito text = "Hola"/>
      <Botoncito  text = "Adios"/>
      <Card
        title="Daniel"
        imageUrl="https://media.istockphoto.com/id/500404999/es/foto/lora-nuca-amarilla-aislado-en-blanco.jpg?s=612x612&w=0&k=20&c=17wlPJp0sPQgidQOvGImPRMlPSiuDmdYBajBkRt6Zdo="
        description="Mascotas:Loro    Hobbie:Series      Libro Favorito:Harry Potter"
      />
      <Card
      title="Calero"
      imageUrl="https://media.istockphoto.com/id/140157656/es/foto/retrato-de-majestuoso-ciervo-rojizo-despedida-en-oto%C3%B1o-oto%C3%B1o.jpg?s=612x612&w=0&k=20&c=D7sBkm2Zc6iBAlLj5OpdlLCRR46cFIGO2HrrpxwPttQ="
      description="Comida:Shushi    Ciudad: Nueva York"
      />
      <Card
      title="Antonio"
      imageUrl="https://images.ctfassets.net/denf86kkcx7r/4IPlg4Qazd4sFRuCUHIJ1T/f6c71da7eec727babcd554d843a528b8/gatocomuneuropeo-97"
      description=" Mascotas: Gato    Ciudad: Nueva York"
      />
    </>
  )
}

export default App
