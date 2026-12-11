import { Link, useNavigate, useParams } from 'react-router'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useVendor } from '../hooks/useVendor.js'

function VendorPage() {
  // /vendor/2415077-kenny-hills gives { id: '2415077-kenny-hills' }.
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const navigate = useNavigate()

  if (loading) return <Loading message="Loading menu…" />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  if (!vendor) {
    return (
      <section className="card">
        <h2>Vendor not found</h2>
        <p className="muted">No vendor has the ID “{id}”.</p>
        <Link to="/">Back to all vendors</Link>
      </section>
    )
  }

  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = menu.map((item) => ({ ...item, vendorName: vendor.name, vendorOwnerUid: vendor.ownerUid ?? null }))
  return (
    <section>
      <button type="button" className="btn btn-small" onClick={() => navigate('/')}>
        ← All vendors
      </button>
      <h2 className="section-title">Menu: {vendor.name}</h2>
      <p className="muted">
        {vendor.location} · Open: {vendor.openHours}
      </p>
      <span className={vendor.isOpen ? 'status open' : 'status closed'}>
        {vendor.isOpen ? 'Open now' : 'Closed'}
      </span>
      <MenuList items={items} isVendorOpen={vendor.isOpen} />
    </section>
  )
}

export default VendorPage