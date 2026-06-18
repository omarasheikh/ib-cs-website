import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/lessons", label: "Lessons" },
  { href: "/curriculum", label: "Curriculum Map" },
  { href: "/resources", label: "Resources" },
  { href: "/homework", label: "Homework" },
  { href: "/revision", label: "Revision" },
  { href: "/about", label: "About" }
];

export default function Navbar() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">IBDP CS</Link>
      <nav aria-label="Main navigation">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>
    </header>
  );
}
