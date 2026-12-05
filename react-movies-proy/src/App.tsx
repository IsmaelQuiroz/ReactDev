
import { BrowserRouter} from "react-router";
import Menu from "./features/home/components/Menu";
import RoutesApp from "./RoutesApp";

function App() {

  return (
    <>
      <BrowserRouter>
        <Menu />
        <div className="container">
          <RoutesApp/>
        </div>
      </BrowserRouter>
    </>


  )
}

export default App
