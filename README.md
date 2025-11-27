# How to Create Digital Products for Etsy

A comprehensive, spec-driven guide book teaching entrepreneurs how to research, create, launch, and scale digital products on Etsy with minimal investment and maximum flexibility.

## Project Overview

This project uses **Spec-Driven Development (SDD)** with **spec-kit-plus** to structure the book creation process, and **Docusaurus** to generate and publish the final documentation site.

### Key Files

- **`constitution.md`** - Core principles and quality standards for the book
- **`spec.md`** - Detailed book specification (structure, chapters, goals)
- **`plan.md`** - Technical implementation plan using Docusaurus
- **`tasks.md`** - Breakdown of implementation tasks by phase

## Quick Start

### Prerequisites

- Node.js 16+ and npm
- Git
- A text editor (VS Code, Cursor, etc.)

### Installation

```bash
# Navigate to project directory
cd /home/uzma/etsy-digital-products-book

# Install dependencies (already done)
npm install

# Start development server
npm start
```

The site will be available at `http://localhost:3000`

## Project Structure

```
etsy-digital-products-book/
├── constitution.md              # Project principles
├── spec.md                      # Book specification
├── plan.md                      # Technical plan
├── tasks.md                     # Implementation tasks
├── docs/                        # Book content (Markdown)
│   ├── intro.md                 # Introduction
│   ├── part-1-foundations/      # Part 1 chapters
│   ├── part-2-creation/         # Part 2 chapters
│   ├── part-3-marketing/        # Part 3 chapters
│   ├── part-4-operations/       # Part 4 chapters
│   └── resources/               # Checklists, templates, tools
├── static/                      # Images, templates, downloads
├── sidebars.ts                  # Navigation structure
├── docusaurus.config.ts         # Docusaurus configuration
└── package.json                 # Dependencies
```

## Development Commands

```bash
# Start development server (hot reload)
npm start

# Build for production
npm run build

# Preview production build locally
npm run serve

# Clear cache and build
npm run clear && npm run build
```

## Content Guidelines

### Writing a Chapter

1. Create a new markdown file in the appropriate part folder
2. Use the following template:

```markdown
---
title: "Chapter Title"
description: "Brief description of what this chapter covers"
---

# Chapter X: Chapter Title

## Learning Objectives
- What readers will learn

## Key Concepts
- Core ideas

## Step-by-Step Guide
- Instructions

## Real Example
- Case study

## Tools & Resources
- Links and recommendations

## Checklist
- Action items

## Summary
- Key takeaways
```

### Formatting

- Use `#` for chapter titles (H1)
- Use `##` for section headings (H2)
- Use `###` for subsections (H3)
- Create checklists with `- [ ]` for tasks
- Link to Etsy: `[Etsy](https://www.etsy.com)`

## Building the Book

### Current Status

✅ Project structure initialized
✅ Docusaurus configured
✅ Specification documents created
⏳ Content chapters (in progress - see `tasks.md`)

### Next Steps

1. Create Part 1 content (Chapters 1-3)
2. Create Part 2 content (Chapters 4-6)
3. Create Part 3 content (Chapters 7-9)
4. Create Part 4 content (Chapters 10-11)
5. Create resources (checklists, templates, case studies)
6. Add images and graphics
7. SEO optimization
8. Build and deploy

See `tasks.md` for detailed task breakdown.

## Publishing

### Web Version
```bash
npm run build
# Deploy the ./build directory to your hosting (Vercel, Netlify, etc.)
```

### PDF Export
```bash
# Install pandoc first
# Then use to convert Markdown to PDF
pandoc docs/*.md -o etsy-digital-products-guide.pdf
```

### eBook (EPUB)
```bash
# Convert Markdown to EPUB format
pandoc docs/*.md -o etsy-digital-products-guide.epub
```

## Team Collaboration

This project is designed for use with AI coding assistants using spec-driven development:

1. Review `constitution.md` for project principles
2. Review `spec.md` for detailed requirements
3. Reference `plan.md` for technical decisions
4. Check `tasks.md` for specific work items

## Troubleshooting

### Port already in use
```bash
# Use different port
npm start -- --port 3001
```

### Build fails
```bash
# Clear cache
npm run clear
npm run build
```

### Node modules issues
```bash
rm -rf node_modules package-lock.json
npm install
```

## Version History

- **v0.1** - Initial project setup with spec-kit-plus
- _Content chapters coming soon_

## License

This guide is provided under MIT License.

## Contributing

For feedback or suggestions on content, please open an issue or submit a pull request.

---

**Started**: November 27, 2025
**Status**: In Development
**Target Completion**: 8-10 weeks
