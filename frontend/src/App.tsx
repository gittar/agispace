import { Routes, Route } from "react-router-dom"
import { AppLayout } from "@/components/app-layout"
import { RaumsuchePage } from "@/pages/raumsuche"
import { RaumDetailsPage } from "@/pages/raum-details"
import { BuchungsbestaetigungPage } from "@/pages/buchungsbestaetigung"
import { MeineBuchungenPage } from "@/pages/meine-buchungen"

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<RaumsuchePage />} />
        <Route path="/raeume/:raumId" element={<RaumDetailsPage />} />
        <Route path="/buchung/:buchungId" element={<BuchungsbestaetigungPage />} />
        <Route path="/meine-buchungen" element={<MeineBuchungenPage />} />
      </Route>
    </Routes>
  )
}

export default App
