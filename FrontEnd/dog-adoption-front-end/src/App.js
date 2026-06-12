import { Route, Routes, BrowserRouter } from "react-router-dom";
import './App.css';
import Home from './components/Home'
import Dogs from './components/Dogs'

function App() {
  return (
   <BrowserRouter>
<Routes>
  <Route path="/Home" element={<Home/>}/>
  <Route path="/Dogs" element={<Dogs/>}/>
</Routes>
   </BrowserRouter>
  

 
  );
}

export default App;
