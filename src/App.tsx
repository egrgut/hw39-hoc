
import './App.css'
import {withAuth} from "./hoc/withAuth.tsx";
import {withLogger} from "./hoc/withLogger.tsx";
import {useState} from "react";
import ProfilePage from "./pages/ProfilePage.tsx";
import ProductsPage from "./pages/ProductsPage.tsx";
import {NavLink, Route, Routes} from "react-router-dom";
const ProtectedProfilePage =withAuth(ProfilePage)
const ProtectedProductsPage = withLogger(withAuth(ProductsPage))

function App() {
const [isLoggedIn, setIsLoggedIn] = useState(false);
function toggleLoggedIn() {
  setIsLoggedIn(currValue=>!currValue);
  if(!isLoggedIn){
    localStorage.setItem("demo-token","lesson-token")
  }else {
    localStorage.removeItem("demo-token")
  }
}

  return (
    <>
<button onClick={toggleLoggedIn}>{isLoggedIn? "Log out": "Log in"}</button>
        <NavLink to="/">Products</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <Routes>
            <Route path="/profile" element={<ProtectedProfilePage isLoggedIn={isLoggedIn}/>}/>
            <Route path="/" element={<ProtectedProductsPage isLoggedIn={isLoggedIn}/>}/>
        </Routes>
    </>
  )
}

export default App
