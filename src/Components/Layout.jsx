import Footer from "./Footer"
import Nav from "./Nav"


const Layout = ({children}) => {
  return (
      <>
     <Nav></Nav>
      <main>{children}</main>
      <Footer></Footer>
    </>
  )
}

export default Layout