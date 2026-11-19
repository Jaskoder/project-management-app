import { FolderKanban, ArrowRight } from "lucide-react"

type FooterLink = {
  label: string
  href: string
}

const createFooterLink = (label: string, href: string): FooterLink => {
  return { label, href }
}

const productLinks: FooterLink[] = [
  createFooterLink("Features", "#features"),
  createFooterLink("Teams", "#teams"),
  createFooterLink("Projects", "#projects"),
  createFooterLink("Pricing", "#pricing"),
]

const companyLinks: FooterLink[] = [
  createFooterLink("About", "#about"),
  createFooterLink("Blog", "#blog"),
  createFooterLink("Careers", "#careers"),
  createFooterLink("Contact", "#contact"),
]

const resourceLinks: FooterLink[] = [
  createFooterLink("Documentation", "#docs"),
  createFooterLink("Guides", "#guides"),
  createFooterLink("Support", "#support"),
  createFooterLink("Community", "#community"),
]

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-background px-10 pt-16 pb-8">
      <div className="mx-auto max-w-7xl">

        {/* HAUT DU FOOTER */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-on-primary">
                <FolderKanban className="h-5 w-5" />
              </div>
              <span className="text-2xl font-bold text-on-background">Parexa</span>
            </div>
            <p className="max-w-xs pt-4 text-sm leading-relaxed text-muted">
              A software that eases your projects management process. Create teams, add them to projects, and watch every detail.
            </p>

            {/* RESEAUX */}
            <div className="flex gap-3 pt-5">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-all hover:border-primary/40 hover:text-primary">
                {/* <Github className="h-4 w-4" /> */}
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-all hover:border-primary/40 hover:text-primary">
                {/* <Twitter className="h-4 w-4" /> */}
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-all hover:border-primary/40 hover:text-primary">
                {/* <Linkedin className="h-4 w-4" /> */}
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-all hover:border-primary/40 hover:text-primary">
                {/* <Youtube className="h-4 w-4" /> */}
              </a>
            </div>
          </div>

          {/* PRODUCT */}
          <div>
            <h4 className="text-sm font-semibold text-on-background">Product</h4>
            <ul className="space-y-3 pt-4">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-sm font-semibold text-on-background">Company</h4>
            <ul className="space-y-3 pt-4">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="text-sm font-semibold text-on-background">Resources</h4>
            <ul className="space-y-3 pt-4">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* NEWSLETTER - petit CTA avant le bas */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-surface p-5 md:flex-row md:items-center">
          <div>
            <p className="text-base font-semibold text-on-background">Stay updated</p>
            <p className="text-sm text-muted">Get product updates and new features, once a month.</p>
          </div>
          <form className="flex w-full gap-2 md:w-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="h-11 w-full rounded-lg border border-line bg-background px-4 text-sm text-on-background placeholder:text-muted focus:border-primary focus:outline-none md:w-72"
            />
            <button className="flex h-11 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary transition-opacity hover:opacity-90">
              Subscribe
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* BAS DU FOOTER */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 md:flex-row">
          <p className="text-sm text-muted">
            © 2026 Parexa. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted transition-colors hover:text-primary">Privacy Policy</a>
            <a href="#" className="text-sm text-muted transition-colors hover:text-primary">Terms of Service</a>
            <a href="#" className="text-sm text-muted transition-colors hover:text-primary">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  )
}