import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const styles = {
    footer: {
      backgroundColor: "#fff",
      borderTop: "1px solid #dee2e6",
      padding: "50px 0 20px 0",
      marginTop: "50px",
      color: "#212529",
      fontSize: "14px",
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 15px",
    },
    heading: {
      fontWeight: "700",
      marginBottom: "20px",
      color: "#ff6600",
      fontSize: "16px",
    },
    link: {
      color: "#212529",
      textDecoration: "none",
      display: "block",
      marginBottom: "10px",
      transition: "0.3s",
    },
    linkHover: {
      color: "#ff6600",
    },
    socialIcon: {
      marginRight: "10px",
      color: "#212529",
      cursor: "pointer",
      fontSize: "16px",
      transition: "0.3s",
    },
    newsletterInput: {
      padding: "8px 12px",
      width: "70%",
      border: "1px solid #dee2e6",
      borderRadius: "4px 0 0 4px",
      outline: "none",
    },
    newsletterBtn: {
      padding: "8px 15px",
      border: "none",
      backgroundColor: "#ff6600",
      color: "#fff",
      borderRadius: "0 4px 4px 0",
      cursor: "pointer",
    },
    bottomBar: {
      borderTop: "1px solid #dee2e6",
      marginTop: "30px",
      paddingTop: "20px",
      textAlign: "center",
      color: "#6c757d",
      fontSize: "13px",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container} className="row">
        {/* About Section */}
        <div className="col-md-3 mb-4">
          <h6 style={styles.heading}>About Us</h6>
          <a href="#" style={styles.link}>Our Story</a>
          <a href="#" style={styles.link}>Careers</a>
          <a href="#" style={styles.link}>Blog</a>
        </div>

        {/* Help Section */}
        <div className="col-md-3 mb-4">
          <h6 style={styles.heading}>Help & Support</h6>
          <a href="#" style={styles.link}>Customer Service</a>
          <a href="#" style={styles.link}>Shipping & Returns</a>
          <a href="#" style={styles.link}>FAQs</a>
        </div>

        {/* Shop Section */}
        <div className="col-md-3 mb-4">
          <h6 style={styles.heading}>Quick links</h6>
          <a href="#" style={styles.link}>Home</a>
          <a href="#" style={styles.link}>Men's Fashion</a>
          <a href="#" style={styles.link}>Women's Fashion</a>
          <a href="#" style={styles.link}>Electronics</a>
          <a href="#" style={styles.link}>Home & Kitchen</a>
        </div>

        {/* Newsletter & Contact Section */}
        <div className="col-md-3 mb-4">
          <h6 style={styles.heading}>Contact & Newsletter</h6>
          <p>Email: support@v-cart.com</p>
          <p>Phone: +91 1234567890</p>
          <p>Address: Bangalore, India</p>

          <div className="d-flex mt-2">
            <input
              type="email"
              placeholder="Your email"
              style={styles.newsletterInput}
            />
            <button style={styles.newsletterBtn}>Subscribe</button>
          </div>

          <div className="mt-3">
            <FaFacebookF style={styles.socialIcon} />
            <FaTwitter style={styles.socialIcon} />
            <FaInstagram style={styles.socialIcon} />
            <FaLinkedinIn style={styles.socialIcon} />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        &copy; {new Date().getFullYear()} V-Cart. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
