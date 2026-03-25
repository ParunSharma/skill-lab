import Home from "./components/Home";
import MyMusic from "./Component/MyMusic";
import PlayList from "./Component/PlayList";


import Navbar from "./components/Navbar";

import{Routes,Route} from "react-router-dom"

function App() {
  return (
    <div>
      <>
      <Navbar/>
      <Routes>
        <Route path="/" element ={<Home/>}/>
        <Route path="/MyMusic" element ={<MyMusic/>}/>
        <Route path="/PlayList" element ={<PlayList/>}/>

        
      </Routes>
      </>
    </div>
  )
}

export default App
