import {SiteHeader} from './components/SiteHeader'
import {HomePage} from './pages/HomePage'
import {Route, Routes} from 'react-router'
import {CatalogPage} from "./pages/CatalogPage.tsx";
import ProgrammePage from "./pages/ProgrammePage.tsx";
import {FilmPage} from "./pages/FilmPage.tsx";
import {NotFoundPage} from "./pages/NotFoundPage.tsx";


export default function App() {
    return (
        <>
            <SiteHeader/>
            <main className="shell">
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path={"/films"} element={<CatalogPage/>}/>
                    <Route path={"/films/:slug"} element={<FilmPage/>}/>

                    {/*Route */}
                    <Route path="/programme" element={<ProgrammePage moment="soir" />} />
                    <Route path="/programme/week-end" element={<ProgrammePage moment="week-end" />} />
                    <Route path="/programme/matinee" element={<ProgrammePage moment="matinee" />} />

                    {/*Page not found */}
                    <Route path={"*"} element={<NotFoundPage/>}/>
                </Routes>
            </main>
        </>
    )
}