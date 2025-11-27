import React, { useEffect } from 'react';
import { useLocation } from '@docusaurus/router';

export default function PDFExportButton(): JSX.Element | null {
  const location = useLocation();
  const isHomepage = location.pathname === '/';

  useEffect(() => {
    // Add click handler for PDF export button
    const handlePDFExport = (e: KeyboardEvent) => {
      // Ctrl+P or Cmd+P for print/export
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        window.print();
      }
    };

    window.addEventListener('keydown', handlePDFExport);
    return () => window.removeEventListener('keydown', handlePDFExport);
  }, []);

  if (isHomepage) {
    return null;
  }

  return (
    <div className="pdf-export-hint">
      <p style={{ fontSize: '12px', opacity: 0.7, margin: 0 }}>
        💡 Press <kbd>Ctrl+P</kbd> (or <kbd>Cmd+P</kbd> on Mac) to export this page as PDF
      </p>
    </div>
  );
}
