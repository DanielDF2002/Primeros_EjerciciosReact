import "./Botoncito.css"
const Botoncito = ({ text = "text" }) => {
  return <button className="haz clic aqui" onClick={()=>console.log("Has hecho clic")}>{text}</button>;
};

export default Botoncito;