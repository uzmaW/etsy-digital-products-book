# Spec-Kit-Plus Quick Reference Guide

Fast lookup guide for generating new Etsy digital product books.

---

## In 30 Seconds

1. Open `SPEC_KIT_PLUS_TEMPLATE.md` (sections 1-4)
2. Fill in your book details:
   - Title, Subtitle, Target Audience
   - 4 Parts (each with 2-3 chapters)
   - Goals and core principles
3. Copy the prompt from `AI_GENERATION_PROMPT.md`
4. Customize with your book details
5. Send to AI (Claude, ChatGPT, etc.)
6. Wait for generation
7. Place files in `/docs/` directory
8. Run `npm start` to verify

---

## Key Files

| File | Purpose | When to Use |
|------|---------|------------|
| `SPEC_KIT_PLUS_TEMPLATE.md` | Full template with all sections | Before generating book |
| `AI_GENERATION_PROMPT.md` | Copy-paste prompts for AI | When requesting generation |
| `QUICK_REFERENCE.md` | This file - fast lookup | Quick memory refresher |
| `constitution.md` | Project principles | Quality standards reference |
| `spec.md` | Original book spec | Reference existing book |

---

## Chapter Essentials (Every Chapter Needs)

```
✓ Learning objectives (3-5)
✓ 2-3 main topic sections
✓ Real case study with numbers
✓ Actionable checklist (5-10 items)
✓ Key takeaways (5-7 bullets)
✓ Tools/resources section
✓ Bridge to next chapter
✓ Word count: 2,000-5,000
```

---

## Book Structure Template

**Typical 11-Chapter Layout:**

```
Introduction (1,500 words)
  ↓
Part 1: Foundations (3 chapters, ~10,500 words)
  Chapter 1: Market overview & opportunity
  Chapter 2: Research & validation
  Chapter 3: Product types & options
  ↓
Part 2: Creation (3 chapters, ~10,500 words)
  Chapter 4: Tools & software
  Chapter 5: Step-by-step creation
  Chapter 6: Setup & organization
  ↓
Part 3: Launch & Sell (3 chapters, ~10,500 words)
  Chapter 7: Shop setup
  Chapter 8: Listings & SEO
  Chapter 9: Marketing strategy
  ↓
Part 4: Growth (2 chapters, ~7,000 words)
  Chapter 10: Analytics & optimization
  Chapter 11: Scaling & sustainability
  ↓
Resources (~5,000 words)
  Checklists, Templates, Tools Guide, Case Studies
```

---

## Checklist: Before Requesting Generation

**Book Details**:
- [ ] Title and subtitle
- [ ] Target audience (age, experience, goals)
- [ ] 4 Part names and descriptions
- [ ] 11 Chapter titles and descriptions

**Style Preferences**:
- [ ] Tone (encouraging? expert? actionable?)
- [ ] Any hype or false promises? (Usually NO)
- [ ] Inclusive examples? (Usually YES)
- [ ] Conversational voice? (Usually YES)

**Content Specifics**:
- [ ] Number of case studies per chapter (Usually 1-2)
- [ ] Specific topics to include
- [ ] Specific earnings targets to reference
- [ ] Any tools or platforms to highlight

**Deliverables**:
- [ ] Just chapters or full book with resources?
- [ ] Cover image needed?
- [ ] PDF/EPUB export needed?
- [ ] Where to save files

---

## Markdown Formatting Rules

```markdown
# Chapter Title (H1 - use once)

## Section Heading (H2)

### Subsection (H3)

**Bold text** for emphasis

- [ ] Checklist item
- [ ] Another item

- Regular list item
- Another item

1. Numbered list
2. Item 2

[Link Text](https://url.com)

```python
code block
```

| Column 1 | Column 2 |
|----------|----------|
| Data 1   | Data 2   |
```

---

## File Organization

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

---

## Frontmatter for Every File

```yaml
---
title: "[Exact Title]"
description: "[One sentence about content]"
---

# Actual Heading Here
```

---

## Word Count Targets

| Component | Words | Notes |
|-----------|-------|-------|
| Introduction | 1,500 | Sets up the book |
| Each Chapter | 2,000-5,000 | Aim for ~3,500 |
| 11 Chapters Total | 38,500 | At 3,500 each |
| Resources | 5,000 | Checklists, templates, tools |
| **Total Book** | **40,000-50,000** | Comprehensive but readable |

---

## Quality Checklist (Verify After Generation)

**Writing Quality**:
- [ ] No typos or grammar errors
- [ ] Professional tone throughout
- [ ] Jargon is explained
- [ ] Examples are specific

**Content Completeness**:
- [ ] All chapters 2,000-5,000 words
- [ ] Learning objectives in each chapter
- [ ] Real case study per chapter
- [ ] Actionable checklist per chapter
- [ ] Key takeaways (5-7) per chapter

**Structure**:
- [ ] Proper frontmatter on all files
- [ ] Correct heading hierarchy (H1, H2, H3)
- [ ] Markdown formatting consistent
- [ ] Links work (test after build)
- [ ] Files in correct directories

**Resources**:
- [ ] 15+ total checklists
- [ ] 10+ templates/worksheets
- [ ] 5-10 detailed case studies
- [ ] Tools comparison included

---

## Commands to Know

```bash
# Test locally during development
npm start                # Start dev server (http://localhost:3000)

# Build for production
npm run build            # Creates ./build directory

# Test production build
npm run serve            # Serves the build locally

# Clear and rebuild
npm run clear && npm run build

# When things break
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## Example Book Ideas (Copy & Customize)

### Printables Focus
**Title**: "The Printables Profit Blueprint"  
**Part 1**: Printables Fundamentals  
**Part 2**: Design & Production  
**Part 3**: Selling & Marketing  
**Part 4**: Scaling & Growth  

### Digital Designs Focus
**Title**: "Digital Designs That Sell"  
**Part 1**: Design Landscape & Opportunity  
**Part 2**: Tools & Design Mastery  
**Part 3**: Building Your Shop & Portfolio  
**Part 4**: Marketing & Scaling  

### Templates Focus
**Title**: "Notion, Excel & Google Sheets Template Empire"  
**Part 1**: Understanding the Template Market  
**Part 2**: Creating Professional Templates  
**Part 3**: Launching & Selling on Etsy  
**Part 4**: Building Multiple Revenue Streams  

### Stock Photography Focus
**Title**: "Stock Photography Passive Income"  
**Part 1**: Photography Fundamentals  
**Part 2**: Shooting & Processing Workflow  
**Part 3**: Licensing & Selling Strategy  
**Part 4**: Scaling Your Photography Business  

---

## Common Mistakes to Avoid

❌ Not specifying word count targets  
✅ Always include: "2,000-5,000 words per chapter, 40,000-50,000 total"

❌ Forgetting case studies  
✅ Always specify: "At least 1 real case study per chapter with earnings"

❌ Unclear chapter topics  
✅ Always explain: "Chapter 5 covers [specific topic] including [specific subtopics]"

❌ Not mentioning templates/checklists  
✅ Always request: "Actionable checklist with 5-10 items per chapter"

❌ Inconsistent formatting  
✅ Always specify: "Follow markdown formatting rules and include YAML frontmatter"

❌ Missing resources  
✅ Always include: "Generate checklists, templates, tools guide, and case studies"

---

## Tips for Best Results

**BE SPECIFIC**
- Instead of: "Create a digital products book"
- Use: "Create a book on selling printables on Etsy targeting creative entrepreneurs ages 25-45"

**BE STRUCTURED**
- List all chapters with descriptions
- Specify tone, style, and examples
- Include word count targets
- Specify file organization

**BE CLEAR**
- Example: "Each chapter must include 1 real case study with monthly earnings figures, 1 checklist with 5-10 items"
- Reference: "Follow /home/uzma/etsy-digital-products-book/SPEC_KIT_PLUS_TEMPLATE.md"

**BE CONSISTENT**
- Use the same template structure for every book
- Maintain the same chapter format
- Keep the same resource organization

---

## After Generation: Next Steps

1. **Check Files**:
   ```bash
   ls -la docs/part-1-*/  # Verify chapters exist
   head -5 docs/part-1-*/chapter-1.md  # Check frontmatter
   ```

2. **Count Words**:
   ```bash
   wc -w docs/*/*.md  # Total word count
   ```

3. **Update Navigation**:
   - Edit `sidebars.ts` with new chapter structure
   - Test in dev: `npm start`

4. **Fix Links**:
   - Check all internal links work
   - Verify external links are active

5. **Deploy**:
   ```bash
   npm run build
   npm run serve  # Test locally
   # Deploy ./build to hosting
   ```

---

## Resources

- **Template Details**: `SPEC_KIT_PLUS_TEMPLATE.md` (sections 1-4)
- **Full Prompt Guide**: `AI_GENERATION_PROMPT.md`
- **Project Constitution**: `constitution.md`
- **Original Spec**: `spec.md`
- **This Quick Reference**: `QUICK_REFERENCE.md`

---

**Last Updated**: November 27, 2025  
**Version**: v1.0
