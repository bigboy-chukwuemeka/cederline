export default function ExistingFooter() {
  return (
    <footer className="account-app__footer">
      <nav className="account-app__footer-nav" aria-label="Cedarline information">
        <a href="/contact">Contact Us</a>
        <a href="/terms">Terms and Conditions</a>
        <a href="/privacy">Privacy Pledge</a>
        <a href="/security">Security</a>
        <a href="/privacy">Notice at Collection</a>
        <a href="/privacy">Online Tracking &amp; Advertising</a>
        <a href="/help">Accessible Banking</a>
        <a href="/contact">Leave Feedback</a>
      </nav>
      <p className="account-app__footer-support">
        Visit <a href="/help">Cedarline Help &amp; Support</a> for guidance on banking and account access.
      </p>
      <section className="account-app__disclosure" aria-label="Product disclosures">
        <h2>
          Non-deposit products including investments, securities, mutual funds, insurance products, crypto assets, and annuities:
        </h2>
        <div className="account-app__disclosure-grid">
          <span>Are not FDIC-insured</span>
          <span>Are not bank guaranteed</span>
          <span>May lose value</span>
          <span>Are not deposits</span>
          <span>Are not a condition of any banking activity</span>
          <span>Are not insured by any government entity</span>
        </div>
      </section>
      <div className="account-app__footer-legal">
        <p>©2026 Cedarline. All rights reserved.</p>
        <p>Cedarline, the Cedarline logo and the Cedarline green are Cedarline trademarks.</p>
        <div className="account-app__footer-brand" aria-label="Cedarline">
          <span className="account-app__brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Cedarline</span>
        </div>
      </div>
    </footer>
  )
}
