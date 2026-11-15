// import ContentProjection from "./ContentProjection";
import { useState } from "react";
import ContentProjection2 from "./ContentProjection2";
import DynamicContent from "./DynamicContent";
// import Header from "./Header";


function UsingContextProjections(){

  const [display, setDisplay] = useState(false);

  return(
    <>
    <ContentProjection2
      superiorPart={<>
        <div>
          <p>Some Text</p>
        </div>
        <img src="./favicon.svg"/>
      </>}

      middlePart={<>
          <input type="checkbox" onChange={ e => setDisplay(e.target.checked)}/>
          <label>Display the hidden message</label>
          
          <DynamicContent displayContent={display}/>
        </>
      }
      inferiorPart={<>
      <input/>
      <p>More text...</p>
      </>}
      

    />

    {/* <ContentProjection>
        <input />
        <div>
          <h4>Some text...</h4>
        </div>
        <img src="./favicon.svg"/>
      </ContentProjection> */}
    </>
  )
}


export default UsingContextProjections;