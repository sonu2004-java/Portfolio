import React from "react";
import Navbar from "./components/Navbar/Navbar.jsx"
import About from "./components/About/About.jsx"
import Services from "./components/services/services.jsx"
import Languages from "./components/Languages/Languages.jsx"
import Contact from "./components/Contact/Contact.jsx"
import Footer from "./components/Footer/Footer.jsx"
import All from "./components/Home/Home.jsx"
const App = () =>{
  return(
    <div>
<Navbar/>
<All/>
<About/>
<Languages/>
<Services/>

<Contact/>
<Footer/>

    
    </div>
  )
}
export default App;