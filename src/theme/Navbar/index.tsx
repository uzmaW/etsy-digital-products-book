import React from 'react';
import Navbar from '@theme-original/Navbar';
import type NavbarType from '@theme/Navbar';
import { useLocation } from '@docusaurus/router';

type NavbarProps = React.ComponentProps<typeof NavbarType>;

function PDFExportLink() {
  const location = useLocation();
  const isHomepage = location.pathname === '/';

  const handlePDFExport = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  if (isHomepage) {
    return null;
  }

  return (
    <a
      href="#pdf-export"
      onClick={handlePDFExport}
      className="pdf-export-button"
      title="Export this page to PDF (or press Ctrl+P)"
    >
      📥 Export to PDF
    </a>
  );
}

export default function NavbarWrapper(props: NavbarProps): JSX.Element {
  return (
    <>
      <style>{`
        .pdf-export-button {
          display: inline-flex;
          align-items: center;
          padding: 8px 16px;
          font-weight: 600;
          font-size: 14px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white !important;
          border-radius: 6px;
          text-decoration: none;
          transition: all 0.3s ease;
          margin-left: 16px;
        }

        .pdf-export-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
          color: white !important;
        }

        .pdf-export-button:active {
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .pdf-export-button {
            padding: 6px 12px;
            font-size: 12px;
            margin-left: 8px;
          }
        }
      `}</style>
      <Navbar {...props} />
      <div
        style={{
          position: 'absolute',
          top: '12px',
          right: '120px',
          zIndex: 100,
        }}
      >
        <PDFExportLink />
      </div>
    </>
  );
}
