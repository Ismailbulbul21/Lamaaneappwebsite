import { NavLink } from 'react-router-dom'
import { SITE_NAME } from '../config/site'

const navClass = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-md px-3 py-2 text-sm font-medium no-underline transition-colors focus-visible:outline-offset-2',
    isActive
      ? 'bg-violet-100 text-violet-950'
      : 'text-[var(--color-muted)] hover:bg-rose-50/80 hover:text-[var(--color-ink)]',
  ].join(' ')

export function SiteHeader() {
  return (
    <header className="border-b border-rose-100/80 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:max-w-4xl">
        <div className="flex items-center gap-3">
          <NavLink
            to="/"
            className="text-lg font-semibold tracking-tight text-[var(--color-ink)] no-underline hover:text-violet-900"
            end
          >
            {SITE_NAME}
          </NavLink>
          <span className="hidden text-sm text-[var(--color-muted)] sm:inline">
            Legal & policies
          </span>
        </div>
        <nav
          aria-label="Primary"
          className="flex flex-wrap gap-1 sm:justify-end"
        >
          <NavLink to="/" className={navClass} end>
            Home
          </NavLink>
          <NavLink to="/policy" className={navClass}>
            Policy
          </NavLink>
          <NavLink to="/terms" className={navClass}>
            Terms
          </NavLink>
          <NavLink to="/child-safety" className={navClass}>
            Child safety
          </NavLink>
          <NavLink to="/data-deletion" className={navClass}>
            Data deletion
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
