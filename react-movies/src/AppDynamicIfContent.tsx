import { useState } from "react";
import DynamicContentIf from "./DynamicContentIf";


function AppDynamicIfContent(){

const [grade, setGrade] = useState<number | null>(null);

  return (
    <>
      <label>Insert the student's grade:</label>
      <input type="number" onChange={e => setGrade(Number(e.target.value))} />

      {grade ?  <DynamicContentIf grade={grade} /> : undefined }
    </>
  )
}

export default AppDynamicIfContent;