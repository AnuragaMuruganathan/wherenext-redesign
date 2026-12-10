import Img from "./Img";
import { CONTACT, NAV } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr__top">
        <a href="#top" className="ftr__logo" aria-label="Back to top">
          <Img name="logo-wherenext-white" alt="Where NeXt?" />
        </a>
        <nav aria-label="Footer">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
            ))}
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
      <div className="ftr__bottom">
        <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer">{CONTACT.addressShort}</a>
        <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">@wherenext</a>
        <span className="ftr__copy">© {new Date().getFullYear()} PT PMA Where Next Oasis</span>
      </div>
    </footer>
  );
}
