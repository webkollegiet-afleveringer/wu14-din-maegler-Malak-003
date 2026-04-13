import { NavLink, Link, Outlet } from "react-router"



export default function App() {

  return (
    <>
      <header>
        <div className="top-header">
          <div className="top-header__left">
            <span> <img src="/paper-plane.png" alt="" />4000@dinmaegler.com</span>
            <span> <img src="/phone.png" alt="" />+45 7070 4000</span>
          </div>
          <span><img src="/prof.png" alt="" />Log ind</span>
        </div>

        <div className="bottom-header">
          <Link to="/"><img src="/logo.png" alt="" /></Link>
          <nav>
            <NavLink to="/homes" className="Link">Boliger til salg</NavLink>
            <NavLink to="/agents" className="Link">Mæglere</NavLink>
            <NavLink to="/favorites" className="Link">Mine favoritter</NavLink>
            <NavLink to="/" className="Link">Kontakt os</NavLink>

          </nav>
        </div>
      </header>


      <main>
        <Outlet />
      </main>

      <footer className="footer-top">
        <div className="footer-header">
          <img src="/logo.png" className="footer-header__logo" />
          <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words.</p>
        </div>
        <div className="footer-main">
          <div className="footer-left">
            <div className="footer-left__item">
              <img src="/bphone.png" alt="" />
              <div className="item-text">
                <span className="footer__contact-label">Ring til os</span>
                <strong>+45 7070 4000</strong>
              </div>
            </div>
            <div className="footer-left__item">
              <img src="/bpaper.png" alt="" />
              <div className="item-text">
                <span className="footer__contact-label">Send en mail</span>
                <strong>4000@dinmaegler.com</strong>
              </div>
            </div>
            <div className="footer-left__item">
              <img src="/blocation.png" alt="" />
              <div className="item-text">
                <span className="footer__contact-label">Butik</span>
                <strong>Stændertorvet 78, 4000 Roskilde</strong>
              </div>
            </div>
            <p className="footer__tagline">Din Mægler Roskilde, er din boligsbutik i lokalområdet.</p>
          </div>
          <div className="footer-right">
            <h4>Quick Links</h4>
            <nav className="footer-right__nav">
              <NavLink className="Link" to="/">Boliger til salg</NavLink>
              <NavLink className="Link" to="/">Mæglere</NavLink>
              <NavLink className="Link" to="/">Kontakt os</NavLink>
              <NavLink className="Link" to="/">Log ind / bliv bruger</NavLink>
            </nav>

          </div>
        </div>
      </footer>
      <div className="footer2">
        <div></div>
        <div></div>
        <div className="footer2__dms">
          <span>Medlem af</span>
          <img src="/DMS.png" alt="" />
          <span>Dansk Mægler Sammenslutning</span>
        </div>
      </div>

      <footer className="footer__bottom">
        <p>Layout By Jit Banik 2020</p>
      </footer>

    </>
  )

}

