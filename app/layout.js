import "bootstrap/dist/css/bootstrap.css"
import BootstrapClient from "./components/BootstrapClient";
import Link from "next/link"

export const metadata = {
  title: "ALL EVENTS!",
  description: "Reto 1 del curso Next.js de Mastermind",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <BootstrapClient />
      <body className="bg-secondary-subtle">
        <nav
          className="navbar bg-dark navbar-expand-lg sticky-top bg-body-tertiary"
          data-bs-theme="dark"
        >
          <div className="container-fluid">
            <Link className="navbar-brand" href="/">
              <img
                src="./img/logoipsum-411.svg"
                alt="Logo"
                height={30}
                className="d-inline-block align-text-top"
              />
              <span className="ps-2 fw-bold">ALL EVENTS!</span>
            </Link>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link" aria-current="page" href="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="./eventList">
                    Eventos
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="./locations">
                    Lugares y salas
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}
