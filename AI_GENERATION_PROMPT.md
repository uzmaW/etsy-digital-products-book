# AI Generation Prompt Template

Use this as a starting point for requesting new Etsy digital product books from AI.

---

## Basic Template (Copy & Customize)

```
Create a complete Etsy digital products book following the Spec-Kit-Plus template.

BOOK IDENTITY:
- Title: [Your Book Title]
- Subtitle: [One-line benefit statement]
- Target Audience: [Age, experience, goals]
- Word Count Target: 40,000-50,000 words

STRUCTURE:
- Part 1: [Name & Description] - Chapters 1-3
- Part 2: [Name & Description] - Chapters 4-6  
- Part 3: [Name & Description] - Chapters 7-9
- Part 4: [Name & Description] - Chapters 10-11

CHAPTER BREAKDOWN:

Part 1:
1. Chapter 1: [Title] - [What it covers]
2. Chapter 2: [Title] - [What it covers]
3. Chapter 3: [Title] - [What it covers]

Part 2:
4. Chapter 4: [Title] - [What it covers]
5. Chapter 5: [Title] - [What it covers]
6. Chapter 6: [Title] - [What it covers]

Part 3:
7. Chapter 7: [Title] - [What it covers]
8. Chapter 8: [Title] - [What it covers]
9. Chapter 9: [Title] - [What it covers]

Part 4:
10. Chapter 10: [Title] - [What it covers]
11. Chapter 11: [Title] - [What it covers]

CONTENT REQUIREMENTS:
- 11 chapters at 3,500-4,500 words each
- 1 introduction chapter (1,500 words)
- Resources section with checklists, templates, and case studies
- At least 1 real case study per chapter (with earnings data)
- At least 1 actionable checklist or template per chapter
- Professional, evidence-based writing
- [Any specific requirements]

TONE & VOICE:
- [Encouraging but realistic / Expert but accessible / Action-oriented / etc.]
- No hype or false promises
- Inclusive examples across different backgrounds
- Conversational, like talking to a knowledgeable friend

DELIVERABLES:
- All chapters in markdown format with proper frontmatter
- Constitution.md - Core project principles
- Spec.md - Detailed book specification
- Plan.md - Technical implementation details
- Tasks.md - Task breakdown by phase
- README.md - Quick start guide
- Checklists.md - All checklists in one document
- Templates.md - All templates in one document
- Tools-guide.md - Comparison of recommended tools
- Case-studies.md - Detailed case studies (5-10)

FILE STRUCTURE:
Place all content in `/home/uzma/etsy-digital-products-book/docs/` following this organization:
```
docs/
├── intro.mdx
├── part-1-[name]/
│   ├── chapter-1.md
│   ├── chapter-2.md
│   └── chapter-3.md
├── part-2-[name]/
│   ├── chapter-4.md
│   ├── chapter-5.md
│   └── chapter-6.md
├── part-3-[name]/
│   ├── chapter-7.md
│   ├── chapter-8.md
│   └── chapter-9.md
├── part-4-[name]/
│   ├── chapter-10.md
│   └── chapter-11.md
└── resources/
    ├── checklists.md
    ├── templates.md
    ├── tools-guide.md
    └── case-studies.md
```

FORMATTING REQUIREMENTS:
- Each markdown file starts with YAML frontmatter:
  ---
  title: "[Exact Title]"
  description: "[One sentence about what it covers]"
  ---
- Chapter headings use single # (H1)
- Section headings use ## (H2)
- Subsections use ### (H3)
- Use proper markdown formatting
- No typos or grammatical errors
- Links properly formatted: [Text](https://url)

QUALITY CHECKLIST:
✓ All chapters between 2,000-5,000 words
✓ Total word count 40,000-50,000
✓ Real success stories with specific metrics
✓ Actionable checklists with 5-10 items each
✓ Professional tone, no hype
✓ Examples are specific and relatable
✓ Evidence-based claims
✓ Inclusive language
✓ Logical flow between chapters
✓ Bridge sentences connecting chapters

REFERENCE TEMPLATE:
Follow the Spec-Kit-Plus template at:
/home/uzma/etsy-digital-products-book/SPEC_KIT_PLUS_TEMPLATE.md

Please generate the complete book with all content, documentation, and supporting materials.
```

---

## Specific Examples You Can Copy

### For a Printables-Focused Book

```
Create a complete book: "The Printables Profit Blueprint: Turn Your Designs Into Passive Income"

Subtitle: Master Canva, Sell on Etsy, and Build a Six-Figure Printables Business

Target Audience: Creative entrepreneurs ages 25-50 with design skills looking to launch a profitable printables business

STRUCTURE:
Part 1: Printables Fundamentals (Why printables work, market analysis, choosing your niche)
Part 2: Design & Production (Tools, creation process, quality standards, file organization)
Part 3: Selling & Marketing (Etsy optimization, Pinterest strategy, paid ads, email marketing)
Part 4: Scaling & Growth (Building product lines, seasonal opportunities, analytics, next-level strategies)

SPECIFIC ELEMENTS:
- Include real Etsy sellers earning $5K-$20K/month from printables
- Step-by-step Canva tutorials with screenshots mentioned
- Comparison of printables vs other digital products
- Niche ideas with market data
- Seasonal printables calendar
- Pricing strategy specific to printables

Follow the Spec-Kit-Plus template and generate all chapters, resources, and documentation.
```

### For a Digital Designs Book

```
Create a complete book: "Digital Designs That Sell: From Freelancer to Etsy Authority"

Target Audience: Graphic designers and creative professionals looking to build passive income on Etsy

STRUCTURE:
Part 1: Digital Design Landscape
Part 2: Design Tools & Workflow Mastery
Part 3: Building Your Design Portfolio & Shop
Part 4: Marketing Strategies & Scaling

INCLUDE:
- Logo design best practices
- Icon set creation process
- Mockup strategies
- Licensing and rights management
- Competitor analysis methods
- Design trend forecasting
- 10+ case studies of successful design sellers

Follow the Spec-Kit-Plus template at:
/home/uzma/etsy-digital-products-book/SPEC_KIT_PLUS_TEMPLATE.md

Generate complete book with all supporting materials.
```

### For Templates/Systems Book

```
Create a complete book: "Notion, Excel & Google Sheets: Build Template Systems That Sell"

Target Audience: Business professionals, productivity enthusiasts, and small business owners creating and selling productivity templates

STRUCTURE:
Part 1: The Template Market (Opportunity, demand, audience types)
Part 2: Creating Professional Templates (Tools, design standards, documentation)
Part 3: Launching & Optimizing on Etsy (Listing strategies, mockups, pricing)
Part 4: Building a Template Empire (Multiple products, recurring revenue, automation)

INCLUDE:
- Notion template best practices
- Excel formula documentation
- Google Sheets automation basics
- Template pricing psychology
- Customization vs one-size-fits-all
- Support strategies for template buyers
- 5 detailed case studies of template creators earning $3K-$15K/month

Follow spec-kit-plus template. Generate all content and supporting materials.
```

---

## Command Format (For Terminal)

If using as a prompt file, save as `new-book-prompt.txt` and reference:

```bash
# Read the prompt and send to Claude/ChatGPT
cat new-book-prompt.txt | pbcopy  # macOS
cat new-book-prompt.txt | xclip -selection clipboard  # Linux
```

---

## Verification Checklist

Before sending a generation request, verify you've included:

**Book Identity**:
- [ ] Exact title
- [ ] Subtitle/tagline
- [ ] Target audience description
- [ ] Word count targets

**Structure**:
- [ ] All 4 parts named and described
- [ ] All 11 chapters titled and described
- [ ] Clear breakdown of what each chapter covers

**Content Requirements**:
- [ ] Word count minimums specified
- [ ] Case study expectations (how many, what type)
- [ ] Checklist/template requirements
- [ ] Any specific examples or data

**Quality Standards**:
- [ ] Tone/voice specified
- [ ] Writing style preferences
- [ ] Quality checklist items
- [ ] Professional standards

**Technical Details**:
- [ ] File format (markdown with YAML)
- [ ] File structure/organization
- [ ] Frontmatter requirements
- [ ] Output directory

**Reference Materials**:
- [ ] Link to Spec-Kit-Plus template
- [ ] Any example books to reference
- [ ] Any style guides or standards

---

## Tips for Best Results

1. **Be Specific**: The more details about your book, the better the output
2. **Reference Template**: Always include the link to SPEC_KIT_PLUS_TEMPLATE.md
3. **Provide Examples**: If you have example case studies or topics, include them
4. **Specify Tone**: Be clear about how you want it to sound
5. **Quality Requirements**: Include your quality checklist expectations
6. **File Organization**: Specify exactly where files should go
7. **Verification Steps**: Ask AI to verify it meets all requirements before completion

---

## Post-Generation Tasks

After AI generates the book:

1. **Verification**:
   - [ ] Check all files are in correct directories
   - [ ] Verify frontmatter on each file
   - [ ] Scan for typos and formatting issues
   - [ ] Verify word counts

2. **Integration**:
   - [ ] Update sidebars.ts with new structure
   - [ ] Update docusaurus.config.ts if needed
   - [ ] Test local build: `npm start`
   - [ ] Check navigation and links

3. **Enhancement**:
   - [ ] Add any custom examples
   - [ ] Include custom case studies
   - [ ] Update with latest data/metrics
   - [ ] Add images/graphics

4. **Deployment**:
   - [ ] Build for production: `npm run build`
   - [ ] Test production build: `npm run serve`
   - [ ] Deploy to hosting platform

---

**Last Updated**: November 27, 2025
