import Navbar from "@/components/Navbar"
import Apresentacao from "@/components/Apresentacao"
import Sobre from "@/components/Sobre"
import Parceiros from "@/components/Parceiros"
import Campi from "@/components/Campi"
import Footer from "@/components/Footer"

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Apresentacao />
        <Sobre />
        <Parceiros />
        <Campi />
      </main>
      <Footer />
    </>
  )
}
