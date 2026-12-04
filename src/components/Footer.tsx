import { credits, links } from "../config";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <Wordmark />
        <p className="footer__note">
          Projeto independente inspirado em <cite>Eu Sou a Lenda</cite>, de Richard Matheson.
        </p>
        <div className="footer__meta">
          {credits.length > 0 ? (
            <ul className="footer__list" aria-label="Créditos">
              {credits.map((credit) => (
                <li key={credit.name} className="footer__credito">
                  <strong>{credit.name}</strong>
                  <span>{credit.role}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>Créditos da equipe em breve.</p>
          )}
          {links.contact && <a href={links.contact.href}>{links.contact.label}</a>}
          {links.social.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
