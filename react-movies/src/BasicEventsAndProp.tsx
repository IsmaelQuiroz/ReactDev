
import { useState } from "react";
import Header from "./Header";
import DisplayText from "./DisplayText";

function BasicEventsAndProp(){
  
  const [message, setMessage] = useState('');

  function handleClick(){
    alert('I also have been clicked')
  }

  function handleKeyup(e : React.KeyboardEvent<HTMLInputElement>){
    console.log(e.currentTarget.value);
    setMessage(e.currentTarget.value);
  }



  return(
    <>
        <Header/>
        <button onClick={() => alert('The Event click it was dispached')}>Ejecute</button>
        <hr/>
        <button onClick={handleClick}>Call Function</button>
        <div>
          {/* <input onKeyUp={e => console.log(e.currentTarget.value)}/> */}
          <input onKeyUp={ e => handleKeyup(e)}/>          
        </div>

      <DisplayText message={message}/>

    </>
  )
}

export default BasicEventsAndProp