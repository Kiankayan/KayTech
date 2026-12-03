import { Link } from "../../i18n/navigation";

type NavbarLinkItem = {
  label: string;
  href: "/#home" | "/#services" | "/#about" | "/#contact";
  section: string;
};

type NavbarLinksProps = {
  items: readonly NavbarLinkItem[];
  activeSection: string;
  mobile?: boolean;
  onNavigate?: (section: string) => void;
};

export default function NavbarLinks({
  items,
  activeSection,
  mobile = false,
  onNavigate,
}: NavbarLinksProps) {
  const navLinkClass = (section: string) =>
    `relative ${
      mobile ? "w-fit" : ""
    } after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
      activeSection === section
        ? "after:scale-x-100"
        : "after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <>
      {items.map((item) => (
        <Link
          key={item.section}
          href={item.href}
          onClick={() => onNavigate?.(item.section)}
          className={navLinkClass(item.section)}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}
