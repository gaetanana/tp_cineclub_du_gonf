import { SiteHeader } from './components/SiteHeader'
import { HomePage } from './pages/HomePage'
import { CatalogPage } from './pages/CatalogPage'

export default function App() {
    return (
        <>
            <SiteHeader />
            <main className="shell">
                <HomePage />
                <CatalogPage />
            </main>
        </>
    )
}