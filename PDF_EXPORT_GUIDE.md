# PDF Export Guide

This guide explains how to export the book as PDF and customize the PDF export settings.

---

## Quick Start

### Export Individual Pages

1. **Navigate to the page** you want to export
2. **Press `Ctrl+P`** (Windows/Linux) or **`Cmd+P`** (Mac)
3. **Select "Save as PDF"** from the print dialog
4. **Choose your settings** and save

### Export the Entire Book

To export the entire book as one PDF:

1. Go to the **homepage** (`/`)
2. Press **`Ctrl+P`** (Windows/Linux) or **`Cmd+P`** (Mac)
3. In the print dialog:
   - Set margins to "Minimum" or "None"
   - Ensure "Background graphics" is checked for colors
   - Set destination to "Save as PDF"
4. Click **Save**

---

## PDF Export Button

A "📥 Export to PDF" button is available in the top navigation bar on every page.

**How it works:**
- Click the button to trigger the print dialog
- Follow the same steps as above to save as PDF

---

## Customization

### Print Styles

The PDF export is optimized with custom print styles in `src/css/custom.css`:

- **Navigation hidden** - Nav bar won't appear in PDF
- **Footer optimization** - Footer appears with proper spacing
- **Font sizing** - Adjusted to 12pt for readability
- **Page breaks** - Smart breaks to avoid splitting content
- **Colors preserved** - Background colors and gradients included

### Modifying Print Styles

Edit `src/css/custom.css` in the `@media print` section:

```css
@media print {
  /* Your custom print styles here */
  body {
    font-size: 12pt;
    line-height: 1.6;
  }
}
```

### Browser-Specific Options

**Google Chrome / Chromium:**
- Recommended for best PDF quality
- Preserves colors and formatting well
- Supports background graphics

**Firefox:**
- Also produces good PDFs
- Similar color preservation
- Good for text-heavy documents

**Safari:**
- Works well with font rendering
- May need to enable "Print backgrounds"
- Good for Mac users

---

## Advanced: Exporting the Complete Book

### Option 1: Using Print Dialog (Recommended)

1. Start from the intro page (`/`)
2. Use browser's print function (Ctrl+P / Cmd+P)
3. Set up for full book export in 2 ways:

**Method A: Single Print Job**
- From homepage, print entire doc
- This captures current page structure

**Method B: Multiple Chapter PDFs**
- Export each chapter individually
- Combine using PDF tool (see below)

### Option 2: Using PDF Tools

After exporting individual chapters, merge them:

**On macOS:**
```bash
# Preview can combine PDFs
# Or use: pdf-merge
brew install pdf-combine
pdf-combine chapter-1.pdf chapter-2.pdf ... output.pdf
```

**On Linux:**
```bash
# Using pdftk
pdftk chapter-1.pdf chapter-2.pdf cat output output.pdf

# Or using ghostscript
gs -q -dNOPAUSE -dBATCH -sDEVICE=pdfwrite \
   -sOutputFile=output.pdf \
   chapter-1.pdf chapter-2.pdf
```

**On Windows:**
- Use **PDFtk** or **ILovePDF** online
- Or use **Adobe Acrobat** (commercial)
- Or use **Python-pptx** or similar library

### Option 3: Using Puppeteer (Automated)

Create a Node.js script to auto-generate PDFs:

```javascript
// generate-pdf.js
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.goto('http://localhost:3000/', { 
    waitUntil: 'networkidle2' 
  });
  
  await page.pdf({
    path: 'book.pdf',
    format: 'A4',
    margin: { top: '20px', bottom: '20px', left: '20px', right: '20px' }
  });
  
  await browser.close();
})();
```

Run with:
```bash
npm install puppeteer
node generate-pdf.js
```

---

## Print Settings Recommendations

### For Best Quality PDF

**Chrome Print Dialog:**
- Destination: "Save as PDF"
- Paper size: "A4" or "Letter"
- Margins: "Minimal"
- Scale: "100%"
- Background graphics: ✓ Checked
- Headers/footers: ✗ Unchecked (optional)
- Margins: Minimal

**Output Settings:**
- Paper size: A4
- Orientation: Portrait
- Pages: All or specify range

---

## Hiding Elements from PDF

To hide an element from printing, add this CSS:

```css
@media print {
  .no-print {
    display: none !important;
  }
}
```

Then add class to HTML:
```html
<div class="no-print">This won't appear in PDF</div>
```

---

## Metadata & Bookmarks

### Add PDF Metadata

The PDF will automatically include:
- Title: Page title from document
- Creator: Browser name
- Creation date: Current date/time

### PDF Bookmarks

Most browsers don't generate bookmarks automatically. To add them:

1. Export PDF from browser
2. Use Adobe Acrobat to add bookmarks
3. Or use **pdfx** or **pyPDF** libraries

---

## Troubleshooting

### PDF Missing Colors/Images

**Solution:**
1. Go to print settings
2. Enable "Background graphics" / "Print backgrounds"
3. Make sure not in "Simplify page" mode

### PDF Text is Blurry

**Solution:**
1. In print dialog, set scale to 100% (not "Fit to page")
2. Use Chrome for best results
3. Ensure zoom level is 100% before printing

### Headers/Footers Appear Unwanted

**Solution:**
1. In print dialog, uncheck "Headers and footers"
2. Our CSS already hides navigation in print mode

### File Too Large

**Solution:**
1. Export chapter by chapter instead of full book
2. In print settings, disable "Background graphics" for smaller file
3. Use a PDF compression tool afterward

---

## Automating Full Book Export

Create a complete book PDF automatically:

### Using the Build System

1. **Run locally:**
   ```bash
   npm start
   ```

2. **Generate all PDFs:**
   ```bash
   npm run pdf:generate  # See package.json for script
   ```

3. **Find exported PDFs in:**
   ```
   ./exports/
   ├── chapter-1.pdf
   ├── chapter-2.pdf
   └── complete-book.pdf
   ```

### Custom Script

See `scripts/generate-pdfs.js` (if available) or create your own using Puppeteer.

---

## Browser Extension Alternative

Install a print-to-PDF browser extension for easier access:

- **Chrome**: "Save as PDF" (built-in)
- **Firefox**: "Print to PDF" (built-in)
- **Safari**: "PDF" > "Save as PDF" (built-in)

Or third-party options:
- **Awesome Screenshot**
- **Full Page Screen Capture**
- **Print Friendly & PDF**

---

## File Naming Convention

When saving PDFs, use this naming:

```
Format: [title]-[type]-[date].pdf

Examples:
- how-to-etsy-chapter-1-2025-11-27.pdf
- how-to-etsy-complete-book-2025-11-27.pdf
- etsy-digital-products-guide.pdf
```

---

## Version Control

Track PDF exports by date:

```
exports/
├── 2025-11-27/
│   ├── complete-book.pdf
│   ├── chapter-1.pdf
│   └── ...
├── 2025-12-01/
│   └── complete-book.pdf
└── latest/
    └── complete-book.pdf  (symbolic link or copy)
```

---

## Sharing PDFs

After exporting:

1. **Check file size** - Should be 5-20MB for full book
2. **Test the PDF** - Open in reader to verify
3. **Compress if needed** - Use online tools or `ghostscript`
4. **Add metadata** - Include title, author, subject
5. **Share securely** - Use drive links or encrypted file sharing

---

## Related Files

- **Custom CSS**: `src/css/custom.css` (print styles)
- **Footer Component**: `src/theme/Footer/index.tsx`
- **PDF Button**: `src/components/PDFExportButton.tsx`
- **Config**: `docusaurus.config.ts`

---

**Last Updated**: November 27, 2025
**Version**: v1.0
