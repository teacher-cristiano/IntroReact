import Header from "./components/Header"

const teste = "Olá Mundo!"

function Number(){
  return(
    <>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis totam aperiam omnis beatae a at rerum perferendis? Doloribus a eos ratione ducimus laboriosam fugit saepe at. Perferendis eligendi ad sint!</p>
    </>
  )
}

function Subtitulo(props){
  return(
    <>
      <h2>{props.nome}</h2>
    </>
  )
}

function CliqueBotao(){
    function mostraMensagem(){
      alert("Você clicou no botão")
    }

    return(
      <button onClick={mostraMensagem}>Clique Aqui</button>
    )
}




export default function App() {

  const numeros = []

for(let i = 0; i < 10; i++ ){
  numeros.push(<p key={i}>{i}</p>)
}

  return (
    <>
     <Header />
     <Number />
     <Subtitulo nome="João" />
     <div>{teste}</div>
     <CliqueBotao />
     <div id="resultado">
        {numeros}
     </div>
    </>
  )
}


