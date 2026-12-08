import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// PostgreSQL Connection Pool Configuration
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'founderlink_db',
  user: process.env.DB_USER || process.env.USER || 'postgres',
  password: process.env.DB_PASSWORD ? String(process.env.DB_PASSWORD) : undefined,
});

// Helper for executing queries
export const query = (text, params) => pool.query(text, params);

// Auto-initialize PostgreSQL tables and initial seed data
export const initDB = async () => {
  try {
    const client = await pool.connect();
    console.log(`✅ Connected to PostgreSQL database: "${process.env.DB_NAME || 'founderlink_db'}"`);

    // 1. Create Users Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(150),
        headline VARCHAR(255),
        bio TEXT,
        skills JSONB DEFAULT '[]'::jsonb,
        location VARCHAR(100),
        avatar VARCHAR(255),
        experience VARCHAR(255),
        education VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Create Startup Posts Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS startup_posts (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        tagline VARCHAR(300) NOT NULL,
        category VARCHAR(100) NOT NULL,
        stage VARCHAR(100) NOT NULL,
        equity VARCHAR(100),
        location VARCHAR(100),
        required_roles JSONB DEFAULT '[]'::jsonb,
        required_skills JSONB DEFAULT '[]'::jsonb,
        description TEXT NOT NULL,
        author_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        author_name VARCHAR(100) NOT NULL,
        author_headline VARCHAR(255),
        author_avatar VARCHAR(255),
        author_email VARCHAR(150) NOT NULL,
        created_at VARCHAR(50)
      );
    `);

    // 3. Check if initial seed data is needed
    const usersCountRes = await client.query('SELECT COUNT(*) FROM users');
    if (parseInt(usersCountRes.rows[0].count, 10) === 0) {
      console.log('🌱 Populating initial seed users and startup ideas in PostgreSQL...');

      // Seed Users
      await client.query(`
        INSERT INTO users (id, name, email, password, role, headline, bio, skills, location, avatar, experience, education) VALUES
        ('usr_1', 'Alex Rivera', 'alex@founderlink.dev', 'password123', 'Full-Stack Engineer & AI Researcher', 'Ex-Stripe engineer building next-gen AI developer tooling', 'Passionate software architect with 6+ years building distributed cloud systems and fine-tuning LLMs.', '["React", "TypeScript", "Node.js", "Python", "PyTorch", "AWS"]'::jsonb, 'San Francisco, CA (Remote)', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', '6 years in tech (4 yrs at Stripe)', 'B.S. Computer Science, Stanford University'),
        ('usr_2', 'Sarah Chen', 'sarah@founderlink.dev', 'password123', 'Product Strategist & FinTech Specialist', 'Former Goldman Sachs analyst, built fintech products with 200k+ MAU', 'Growth and product-focused entrepreneur with deep expertise in financial compliance.', '["Product Strategy", "FinTech", "Financial Modeling", "Venture Capital"]'::jsonb, 'New York, NY (Hybrid)', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80', '5 years (FinTech Operations)', 'MBA, Harvard Business School'),
        ('usr_3', 'Marcus Vance', 'marcus@founderlink.dev', 'password123', 'Lead Product Designer & UI/UX Director', 'Design system expert creating delightful user experiences', 'Designer turned founder. Obsessed with micro-interactions and sleek minimalist aesthetics.', '["UI/UX Design", "Figma", "Design Systems", "Branding"]'::jsonb, 'Austin, TX (Remote)', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', '7 years in design leadership', 'B.A. Graphic Design, RISD');
      `);

      // Seed Startup Posts
      await client.query(`
        INSERT INTO startup_posts (id, title, tagline, category, stage, equity, location, required_roles, required_skills, description, author_id, author_name, author_headline, author_avatar, author_email, created_at) VALUES
        ('post_1', 'NeuroFlow – Autonomous Code Refactoring & Tech Debt Remediation', 'AI agent that inspects legacy codebases, runs regression tests, and submits clean PRs automatically.', 'Artificial Intelligence', 'Prototype / MVP', '20% - 30% Equity', 'Remote / Worldwide', '["Business Co-founder / CEO", "Head of Growth"]'::jsonb, '["B2B SaaS Sales", "Enterprise GTM", "Venture Fundraising"]'::jsonb, 'Legacy code maintenance costs enterprises over $300B annually. NeuroFlow connects directly to GitHub repositories, analyzes architecture bottlenecks, and generates safe automated refactoring pull requests.', 'usr_1', 'Alex Rivera', 'Ex-Stripe engineer building next-gen AI developer tooling', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', 'alex@founderlink.dev', '2026-08-10'),
        ('post_2', 'PayPulse – Cross-Border Instant Settlement Rails for Gig Workers', 'Zero-fee international payroll and micro-pension platform for global remote teams.', 'FinTech', 'Early Traction', '25% - 35% Equity', 'New York / Remote', '["Technical Co-founder / CTO", "Full-Stack Web3 / Node Engineer"]'::jsonb, '["Node.js", "PostgreSQL", "Banking APIs", "React"]'::jsonb, 'Over 40 million remote freelancers face 4-8% foreign exchange fees. PayPulse enables real-time dollar-pegged settlements with instant local currency payouts across 30+ countries.', 'usr_2', 'Sarah Chen', 'Former Goldman Sachs analyst, built fintech products with 200k+ MAU', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80', 'sarah@founderlink.dev', '2026-08-12'),
        ('post_3', 'AuraHealth – Personalized Continuous Biomarker & Sleep Intelligence', 'Merging wearable sensor streams with custom AI nutrition and circadian cycle optimization.', 'HealthTech', 'Idea Stage', '50% Equal Split', 'Austin / Remote', '["Full-Stack Mobile Engineer", "Biomedical Data Scientist"]'::jsonb, '["React Native / Flutter", "Python", "HealthKit / Wearable APIs"]'::jsonb, 'Current health trackers give users endless numbers but zero actionable insights. AuraHealth synthesizes wearable telemetry into personalized health recommendations.', 'usr_3', 'Marcus Vance', 'Lead Product Designer & UI/UX Director', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', 'marcus@founderlink.dev', '2026-08-14');
      `);

      console.log('✅ Seed data inserted successfully into PostgreSQL tables.');
    }

    client.release();
  } catch (err) {
    console.error('❌ PostgreSQL Connection / Initialization Error:', err.message);
    console.error('👉 Please check your .env database credentials (DB_USER, DB_PASSWORD, DB_NAME, DB_PORT).');
  }
};
