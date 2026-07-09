import { Link } from 'react-router-dom'

const social = [
  ['IG', 'https://instagram.com'],
  ['TIKTOK', 'https://tiktok.com'],
  ['X', 'https://x.com'],
]

export default function Footer() {
  return (
    <footer className="border-t border-bd bg-bgs">
      <div className="mx-auto max-w-container px-5 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="font-script text-4xl leading-tight">Avait</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wide2 text-ts">
              wear the wait.
            </p>
          </div>

          <FooterCol
            title="SHOP"
            items={[
              ['All Pieces', '/shop'],
              ['Tops', '/shop'],
              ['Bottoms', '/shop'],
            ]}
          />
          <FooterCol
            title="INFO"
            items={[
              ['About', '/about'],
              ['Sustainability', '/about'],
              ['Contact', '/about'],
            ]}
          />

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wide2 text-ts">
              FOLLOW
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {social.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-sans text-sm text-tp transition-colors hover:text-accent"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-bd pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-wide2 text-ts">
            © 2025 Avait — All rights reserved
          </p>
          <p className="font-mono text-[10px] uppercase tracking-wide2 text-ts">
            Privacy Policy <span className="mx-2">|</span> Terms
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] uppercase tracking-wide2 text-ts">
        {title}
      </h4>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map(([label, to]) => (
          <li key={label}>
            <Link
              to={to}
              className="font-sans text-sm text-tp transition-colors hover:text-accent"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
