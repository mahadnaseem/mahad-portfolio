# Mahad Naseem — Personal Portfolio Website

## Project Overview
A personal portfolio website for Mahad Naseem — a BI Analyst and emerging Data/AI professional based in Karachi, Pakistan. This site should feel like it belongs to someone who builds fintech infrastructure, not a generic developer template.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion for animations
- Deployed on Vercel

## Design Direction
- **Aesthetic**: Dark theme with an editorial/luxury-tech feel. Think Bloomberg Terminal meets a high-end design portfolio. NOT a generic purple-gradient dev portfolio.
- **Typography**: Distinctive, characterful fonts. NO Inter, Roboto, Arial, or system fonts. Use Google Fonts — pair a striking display font with a clean body font.
- **Color**: Deep dark backgrounds (#0a0a0a range) with a sharp accent color (consider fintech-appropriate: electric teal, gold, or warm amber). Avoid purple gradients.
- **Motion**: Smooth scroll-triggered reveals, staggered entrance animations, subtle hover effects. One well-orchestrated page load sequence.
- **Layout**: Asymmetric, editorial. Large typography. Generous whitespace. Grid-breaking hero section.

## Content Sections

### 1. Hero
- Name: Mahad Naseem
- Tagline: Business Intelligence Analyst — building data infrastructure for fintech
- Subtle animated background (noise texture, gradient mesh, or geometric pattern)
- Links to LinkedIn, GitHub, Email

### 2. About
- BI Analyst at Swich (Numbers Pvt. Ltd.), a Karachi-based fintech startup
- Previously: Data Analyst at Liberty Books, Data & AI Intern at Marketlytics
- Education: BE Computer & Information Systems Engineering, NED University (2020-2024)
- Certifications: Associate Data Scientist (DataCamp)
- Currently building: payment gateways, fraud detection, AI-driven lead systems, settlement pipelines

### 3. Experience (Timeline or Cards)
**Swich (Numbers Pvt. Ltd.)** — Business Intelligence Analyst | Jul 2025 – Present
- Scaled transaction reporting 95% (30k → 400k+ daily records) via SQL optimization
- Automated monthly TPV reporting across 4 services covering 1.5M+ transactions (Airflow + Docker)
- Built AI-driven lead qualification: Urdu voice bot (OpenAI Realtime API) + WhatsApp automation + Azure Functions (~$0.20/call)
- Full-stack settlement ETL pipeline (FastAPI + Airflow + Power BI) with merchant costing engine
- Fraud detection engine: 1,645 high-risk accounts across 460K+ users via multi-factor risk scoring
- Pakistani CNIC validation system with layered heuristic checks
- Automated Slack & Email notification workflows via n8n

**Liberty Books Pvt. Ltd.** — Data Analyst | Nov 2024 – Jul 2025
- Production SSIS ETL pipeline fixing critical data gaps, automated daily refreshes
- Enterprise-wide Power BI dashboard for executive decision-making
- 30-40% reduction in stock-out incidents through sell-out trend analysis (200+ titles)
- Outlet-level performance analytics, dead stock identification, strategic stock relocation

**Marketlytics** — Data & AI Intern | Jun 2024 – Aug 2024
- Power BI dashboard integrating Google BigQuery + GA4 for US client
- Forecasting models and YoY comparison metrics
- 80% reduction in data query times via scheduled incremental refresh

### 4. Skills (Visual/Interactive)
- **Data & Viz**: Python, Pandas, SQL, Power BI, Tableau, Looker Studio
- **ML/AI & Automation**: NumPy, Scikit-Learn, TensorFlow, PyTorch, LangChain, OCR, ChromaDB, FAISS, RAG, OpenAI Realtime, n8n
- **Backend & Cloud**: Flask, FastAPI, WebRTC, Docker, AWS S3, Azure Functions, Postman
- **Data Engineering**: ETL Pipeline Design, SSIS, Apache Airflow, Stored Procedures

### 5. Projects (Cards with hover effects)
- **Math Solver ChatBot** (Client Project): Flask backend, Pix2Text OCR + Google Gemini API, MySQL chat history
- **AI-Driven Lead Qualification System**: Urdu voice bot, WhatsApp automation, Azure Functions webhooks
- **Fraud Detection Engine**: Multi-factor risk scoring across 460K+ users
- **Weather Predictor**: ML classification models with full EDA pipeline
- **RAG Academic Chatbot** (Final Year Project): ChromaDB + LLM for engineering students

### 6. Contact
- Email: mahadnaseem900@gmail.com
- Phone: 0330-3901725
- LinkedIn: linkedin.com/in/mahad-naseem
- GitHub: github.com/mahadnaseem
- Location: Karachi, Pakistan

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check

## Conventions
- Use App Router (app/ directory)
- Server components by default, "use client" only when needed
- All styles via Tailwind utility classes
- Animations via Framer Motion
- Images in public/ directory
- TypeScript strict mode
