
import Footer from "../footer/Footer"
import Navbar from "../navbar/Navbar"



const LayoutComponent = ({children}) => {
 
  return (
    <div className="scroll-smooth h-[100lvh]">

        <Navbar />
        {children}
        <Footer />
    </div>
  )
}

export default LayoutComponent