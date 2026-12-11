import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Loading } from './Status.jsx'

// Shared frame for every page. <Outlet /> is where the current page appears.
function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        {/* shown while a lazy page (dashboard, admin, seed) downloads */}
        <Suspense fallback={<Loading message="Loading page…" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default Layout
