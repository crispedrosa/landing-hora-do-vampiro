import { useState } from "react";
import Button from "./Button";
import { brand } from "../config";
import Wordmark from "./Wordmark";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "História", href: "#historia" },
  { label: "Gameplay", href: "#gameplay" },
  { label: "Galeria", href: "#galeria" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="header__inner container">
        <div className="header__brand">
          <img className="header__logo" src={brand.logo} alt="" width={40} height={40} />
          <Wordmark />
        </div>
        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
        <nav
          id="menu-principal"
          className={`header__nav${open ? " is-open" : ""}`}
          aria-label="Navegação principal"
        >
          {navigation.map((item) => (
            <a key={item.href} className="header__link" href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
          <Button href="#jogar" size="small" onClick={close}>
            Jogar agora
          </Button>
        </nav>
      </div>
    </header>
  );
}
