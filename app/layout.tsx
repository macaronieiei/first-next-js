import Navbar from "@/components/navbar"
import './globals.css'
function layout({children}) {
  return (
    <html>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
export default layout