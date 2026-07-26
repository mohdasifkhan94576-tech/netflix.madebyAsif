import React from 'react';

function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Netflix, Inc. All rights reserved.</p>
      <p style={{ marginTop: 6 }}>Netflix Clone Project</p>
    </footer>
  );
}

export default Footer;
