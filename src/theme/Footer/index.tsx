import React from 'react';

export default function FooterWrapper(): JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <div className="simple-footer">
      <p className="copyright-text">
        © {currentYear} How to Create Digital Products for Etsy. All rights reserved.
      </p>
    </div>
  );
}
