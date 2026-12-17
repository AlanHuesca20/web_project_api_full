import HeaderLogo from "../../images/logo.svg";

export default function Header({ isLoggedIn, onLogout }) {
  return (
    <header className="header page__section">
      <img
        alt="Logotipo Around The U.S."
        className="logo header__logo"
        src={HeaderLogo}
      />
      {isLoggedIn && (
        <button className="header__logout" type="button" onClick={onLogout}>
          Cerrar sesión
        </button>
      )}
    </header>
  );
}
