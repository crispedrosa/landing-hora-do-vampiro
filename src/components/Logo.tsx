import { brand } from "../config";

/** Logotipo original da tela inicial: lua e lettering em Lacquer. */
export default function Logo() {
  return (
    <h1 className="logo">
      <span className="logo__canvas">
        <img className="logo__moon" src={brand.moon} alt="" />
        <span className="logo__top">Hora do</span>
        <span className="logo__bottom">Vampiro</span>
      </span>
    </h1>
  );
}
