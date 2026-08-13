import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Bredcrubs = ({ name }) => {
  const location = useLocation()
  const pathnames = location.pathname.split('/').filter(Boolean)

  const crumbs = pathnames.map((value, index) => {
    const to = `/${pathnames.slice(0, index + 1).join('/')}`
    const isLast = index === pathnames.length - 1
    const rawLabel = value.replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())
    const label = isLast && name && /^\d+$/.test(value) ? name : rawLabel

    return {
      label,
      to,
      isLast,
    }
  })

  return (
    <section id="breadcrumbs" className="pt-6 bg-gray-50">
      <div className="container mx-auto px-4">
        <ol className="list-reset flex flex-wrap items-center">
          <li>
            <Link to="/" className="font-semibold hover:text-primary">
              Home
            </Link>
          </li>

          {crumbs.length > 0 && <li className="mx-2">&gt;</li>}

          {crumbs.map((crumb, index) => (
            <React.Fragment key={crumb.to}>
              <li>
                {crumb.isLast ? (
                  <span className="font-semibold text-gray-700">{crumb.label}</span>
                ) : (
                  <Link to={crumb.to} className="font-semibold hover:text-primary">
                    {crumb.label}
                  </Link>
                )}
              </li>
              {index < crumbs.length - 1 && <li className="mx-2">&gt;</li>}
            </React.Fragment>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Bredcrubs
