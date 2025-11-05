import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Home"
import Nav from "./Nav"
import Details from "./Details"
import Panier from "./Panier"


function App() {

  return (
    <BrowserRouter>
    <Nav />
    <Routes>
      <Route path="/" element={ <Home />}/>
      <Route path="/details/:id" element={ <Details />}/>
      <Route path="/panier" element={ <Panier />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
