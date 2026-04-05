export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cols">
          <div className="footer__col">
            <p className="footer__col-title">Studio</p>
            <address>
              14 Whitfield Street<br />
              Fitzrovia, London<br />
              W1T 2RH, United Kingdom
            </address>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">Contact</p>
            <p><span>studio@craigharrison.co.uk</span></p>
            <p><span>+44 (0)20 7123 4567</span></p>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">Services</p>
            <p>Residential Design</p>
            <p>Commercial Architecture</p>
            <p>Heritage Restoration</p>
            <p>Urban Planning</p>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">Follow</p>
            <p><span>Instagram</span></p>
            <p><span>LinkedIn</span></p>
          </div>
        </div>
      </div>
    </footer>
  )
}
