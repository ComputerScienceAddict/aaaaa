import Link from "next/link";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Overview", href: "/services" },
      { label: "Operations", href: "/operations" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "Process", href: "/process" },
      { label: "Results", href: "/results" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Case studies", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Documentation", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface-alt">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 py-8 sm:grid-cols-3 sm:py-6">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-[13px] font-semibold tracking-[.007em] text-headline">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href === "#" ? (
                      <span className="text-[12px] text-graytext">{link.label}</span>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[13px] text-graytext transition-colors hover:text-headline"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border py-4 sm:flex-row sm:items-center sm:gap-2">
          <p className="text-[12px] leading-relaxed text-graytext">
            Copyright &copy; {new Date().getFullYear()} Hooliworks. All rights
            reserved.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-[12px] text-graytext transition-colors hover:text-headline"
            >
              Privacy Policy
            </a>
            <span className="text-border">|</span>
            <a
              href="#"
              className="text-[12px] text-graytext transition-colors hover:text-headline"
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
