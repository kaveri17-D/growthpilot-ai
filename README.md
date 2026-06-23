# GrowthPilot AI — Your AI Growth Operating System

GrowthPilot AI is a production-grade, multi-tenant AI-powered growth automation platform. It integrates SEO, AEO, content pipelines, scheduler workflows, lead qualifiers, and CRM operations into an agency-grade "mission control" command center.

---

## 🚀 Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Radix UI
- **Database**: Supabase (Postgres) with Row Level Security (RLS) policies
- **AI Engine**: Google Gemini API via `@google/generative-ai`
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod

---

## 🛠️ Installation & Setup

1. **Clone and Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env` or `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Add your Supabase URL, Anon Key, Service Key, and Gemini API keys.
   *Note: If no keys are provided, GrowthPilot AI automatically runs in high-fidelity mock/simulation mode, allowing full evaluation without external APIs.*

3. **Deploy Database Migrations**:
   The database schema is defined in `supabase/migrations/0001_init.sql`. Propose or apply it to your Supabase project editor to configure tables, indexes, and automatic triggers.

4. **Seed the Tadoba Pench Safari Demo**:
   Execute the database seeder to populate all metrics, content calendars, inquiries, and CRM leads:
   ```bash
   npm run seed
   ```

5. **Start Local Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to access the command center.

---

## 🔑 Demo Access Preset

When running keyless:
- **Email**: `demo@growthpilot.ai`
- **Password**: `demo12345`
- *(Or click the 'LAUNCH MOCK DEMO' button on the login screen to log in immediately)*

