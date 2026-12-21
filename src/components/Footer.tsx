/** Site footer preserving TokenLab's original structure and links. */
export function Footer() {
  return (
    <footer className="SiteFooter">
      <div className="FooterContent">
        <div className="FooterBrand">
          <div className="BrandLogo">
            <span className="BrandLogoIcon">◆</span>
            <span className="BrandLogoText">
              Token<span>Lab</span>
            </span>
          </div>
          <p>
            Securely decode, verify, and inspect JSON Web Tokens directly within your browser. No
            data is ever sent to our servers.
          </p>
        </div>

        <div className="FooterLinks">
          <div className="FooterColumn">
            <h3>Resources</h3>
            <a href="#">Documentation</a>
            <a href="#">JWT Standard</a>
          </div>
          <div className="FooterColumn">
            <h3>Legal</h3>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

      <div className="FooterBottom">
        <p>&copy; 2026 TokenLab</p>
      </div>
    </footer>
  );
}
