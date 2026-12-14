
import { BrowserRouter} from "react-router";
import Menu from "./features/home/components/Menu";
import RoutesApp from "./RoutesApp";

function App() {

  return (
    <>
      <BrowserRouter>
        <Menu />
        <div className="container mb-5">
          <RoutesApp/>
        </div>
      </BrowserRouter>
    </>


  )
}

export default App
