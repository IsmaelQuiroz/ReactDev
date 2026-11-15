import { useState, useEffect } from "react";


function Watch() {

  const [currentDate, setCurrentDate] = useState(new Date);

  useEffect(() => {
    const timerId = setInterval(() => {
                setCurrentDate(new Date);
            },1000)

    return () => clearInterval(timerId);
  },[])

  return (
    <>
      <h3>React Example</h3>
      <input  />
      <div>{currentDate.toString()}</div>
    </>
  )
}

export default Watch