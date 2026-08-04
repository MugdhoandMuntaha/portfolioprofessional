-- ========================================================
-- Supabase Schema & Seed Script for Publications & Testimonials
-- ========================================================

-- 1. Drop legacy notes table (optional)
DROP TABLE IF EXISTS notes;

-- 2. Create the Publications table
CREATE TABLE IF NOT EXISTS publications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'Journal Article', -- 'Journal Article', 'Conference Paper', 'Book / Chapter', 'Preprint', 'Technical Monograph'
    category TEXT NOT NULL DEFAULT 'AI/ML',       -- 'AI/ML', 'Cybersecurity', 'Full-Stack Web Dev', 'Cloud & Systems', etc.
    authors TEXT NOT NULL,
    venue TEXT NOT NULL,                          -- e.g. IEEE TIFS, Springer, ACM CCS, etc.
    publisher TEXT,
    year INTEGER NOT NULL DEFAULT EXTRACT(YEAR FROM CURRENT_DATE),
    doi TEXT,
    isbn TEXT,
    url TEXT,
    pdf_url TEXT,
    citations INTEGER DEFAULT 0,
    is_peer_reviewed BOOLEAN DEFAULT true,
    is_open_access BOOLEAN DEFAULT true,
    abstract TEXT NOT NULL,
    key_contributions TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable Row Level Security (RLS) for Publications
ALTER TABLE publications ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all publications
CREATE POLICY "Allow public read access to publications"
    ON publications FOR SELECT
    USING (true);

-- Allow authenticated admins to insert publications
CREATE POLICY "Allow authenticated insert to publications"
    ON publications FOR INSERT
    WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated admins to update publications
CREATE POLICY "Allow authenticated update to publications"
    ON publications FOR UPDATE
    USING (auth.role() = 'authenticated');

-- Allow authenticated admins to delete publications
CREATE POLICY "Allow authenticated delete to publications"
    ON publications FOR DELETE
    USING (auth.role() = 'authenticated');

-- 4. Seed Data for Publications
INSERT INTO publications (
    title,
    type,
    category,
    authors,
    venue,
    publisher,
    year,
    doi,
    isbn,
    url,
    pdf_url,
    citations,
    is_peer_reviewed,
    is_open_access,
    abstract,
    key_contributions
) VALUES
(
    'Deep Multi-Task Learning for Real-Time Zero-Day Malware Detection & Adversarial Robustness in Cloud-Native Infrastructure',
    'Journal Article',
    'AI/ML & Cybersecurity',
    'Shah Md Al Junaid, Dr. M. Rahman, Prof. A. Vance',
    'IEEE Transactions on Information Forensics and Security (TIFS)',
    'IEEE',
    2025,
    '10.1109/TIFS.2025.3421098',
    NULL,
    'https://doi.org/10.1109/TIFS.2025.3421098',
    '#',
    18,
    true,
    true,
    'Modern cloud-native systems face aggressive zero-day malware attacks that easily bypass dynamic heuristic filters. In this paper, we propose a multi-task transformer architecture that processes raw binary assembly and API invocation graphs in parallel. Our approach incorporates dynamic gradient perturbation during training to ensure adversarial robustness. Experimental evaluation on 45,000 malware samples demonstrates 99.4% detection accuracy with less than 3.2ms latency per microservice execution.',
    '• Designed dynamic opcode-graph multi-task transformer model.
• Created adversarial perturbation pipeline resisting FGSM and JSMA attacks.
• Benchmarked model on Kubernetes edge nodes with 99.4% precision and minimal memory footprint.'
),
(
    'AHM-SSO U-Net: Adaptive Hybrid Multi-Swarm Optimization for Automated Brain Tumor Segmentation in Multi-Modal MRI',
    'Conference Paper',
    'AI/ML',
    'Shah Md Al Junaid, K. Ahmed, S. Ray',
    'IEEE International Conference on Image Processing (ICIP 2025)',
    'IEEE',
    2025,
    '10.1109/ICIP.2025.9812401',
    NULL,
    'https://doi.org/10.1109/ICIP.2025.9812401',
    '#',
    12,
    true,
    false,
    'Volumetric segmentation of gliomas in multi-modal Magnetic Resonance Imaging (MRI) is essential for precision neuro-oncology. We introduce AHM-SSO U-Net, an adaptive hybrid multi-swarm algorithm coupled with scatter-oscillation techniques to dynamically tune feature attention weights and loss function parameters in deep U-Net architectures. Tested on the BraTS dataset, our system achieves a Dice Similarity Coefficient of 0.912 for core tumor regions.',
    '• Hybridized multi-swarm particle optimization with scatter-oscillation for loss weight tuning.
• Implemented automated slice quality control and geometric contour filtering.
• Improved Dice Similarity Coefficient by +4.2% over baseline 3D U-Net models.'
),
(
    'Architecting Secure Full-Stack Web Applications: From React Interfaces to Zero-Trust Edge Systems',
    'Book / Chapter',
    'Full-Stack Web Dev & Cybersecurity',
    'Shah Md Al Junaid',
    'Monograph & Professional Guidebook, TechPress Academic Publishing',
    'Springer / TechPress',
    2025,
    NULL,
    '978-3-031-45920-1',
    'https://isbnsearch.org/isbn/9783031459201',
    '#',
    24,
    true,
    true,
    'A comprehensive reference book detailing end-to-end security architectures for modern web applications. The monograph bridges client-side React state security, WebAssembly sandboxing, SSR token rotation, zero-trust microservice proxies, and cryptographic database field encryption. Includes real-world security audits and automated CI/CD static code analysis pipelines.',
    '• Authored 12 detailed chapters on modern React/Node.js threat modeling & security.
• Formulated defense-in-depth frameworks for OAuth2, JWT refreshing, and CSP strict nonce isolation.
• Reviewed by senior security architects from Google and Cloudflare.'
),
(
    'Optimizing Micro-Frontend Hydration and Real-Time State Synchronization in Distributed Edge Architectures',
    'Journal Article',
    'Full-Stack Web Dev',
    'Shah Md Al Junaid, R. Davies',
    'Journal of Systems and Software (Elsevier)',
    'Elsevier',
    2024,
    '10.1016/j.jss.2024.112045',
    NULL,
    'https://doi.org/10.1016/j.jss.2024.112045',
    '#',
    31,
    true,
    true,
    'As web applications transition to micro-frontend architectures, client-side bundle size overhead and hydration delays severely impact First Input Delay (FID) and Interaction to Next Paint (INP). We introduce an event-driven selective hydration runtime that streams partial DOM subtrees based on user viewport intersection and predictive cursor velocity.',
    '• Created sub-millisecond edge state synchronization protocol over WebSockets/WebRTC.
• Reduced hydration CPU blocking time by 38% on mobile processors.
• Published open-source benchmark suite for micro-frontend evaluation.'
),
(
    'Lattice-Based Post-Quantum Cryptography in Browser Runtimes via WebAssembly',
    'Conference Paper',
    'Cybersecurity & Web Dev',
    'Shah Md Al Junaid, Prof. T. Nakagawa',
    'ACM Conference on Computer and Communications Security (CCS Workshop)',
    'ACM',
    2024,
    '10.1145/3658644.3670129',
    NULL,
    'https://doi.org/10.1145/3658644.3670129',
    '#',
    15,
    true,
    false,
    'Preparing client-side web platforms for post-quantum security requires executing quantum-resistant cryptographic primitives directly within web browsers. This paper benchmarks C/C++ implementations of CRYSTALS-Kyber and Dilithium compiled to WebAssembly (Wasm) with SIMD vector extensions across Chromium and WebKit runtimes.',
    '• Benchmarked PQC primitives in WebAssembly SIMD vs pure JS runtimes.
• Demonstrated 4.8x acceleration in key generation and signature verification speed.
• Mitigated side-channel browser timing attacks via constant-time Wasm memory layout.'
),
(
    'Vulnerability Benchmarking of LLM-Generated Web Application Code: A Static & Dynamic Security Study',
    'Preprint',
    'AI/ML & Cybersecurity',
    'Shah Md Al Junaid',
    'arXiv Cryptography and Security (cs.CR / cs.SE)',
    'arXiv',
    2026,
    '10.48550/arXiv.2601.08912',
    NULL,
    'https://arxiv.org/abs/2601.08912',
    '#',
    8,
    false,
    true,
    'Generative AI assistants are increasingly used to auto-complete frontend React hooks and backend Express/FastAPI routes. In this empirical study, we analyze 5,000 AI-generated web code snippets for OWASP Top 10 vulnerabilities including SQL injection, XSS, and broken object-level authorization (BOLA). We propose AST-guided prompt guardrails that enforce secure coding patterns automatically.',
    '• Evaluated 5,000 AI code snippets across 5 commercial LLMs.
• Discovered 29.4% security flaw occurrence rate in unprompted web backend code.
• Built open-source linter plugin filtering unsafe LLM outputs before commit.'
);


-- ========================================================
-- 5. Create Testimonials Table & Policies
-- ========================================================
CREATE TABLE IF NOT EXISTS testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    company TEXT,
    text TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    avatar_url TEXT,
    visible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for Testimonials
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Allow public read access to testimonials
CREATE POLICY "Allow public read access to testimonials"
    ON testimonials FOR SELECT
    USING (true);

-- Allow authenticated admins to insert testimonials
CREATE POLICY "Allow authenticated insert to testimonials"
    ON testimonials FOR INSERT
    WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated admins to update testimonials
CREATE POLICY "Allow authenticated update to testimonials"
    ON testimonials FOR UPDATE
    USING (auth.role() = 'authenticated');

-- Allow authenticated admins to delete testimonials
CREATE POLICY "Allow authenticated delete to testimonials"
    ON testimonials FOR DELETE
    USING (auth.role() = 'authenticated');

-- Seed Data for Testimonials
INSERT INTO testimonials (name, role, company, text, rating, visible) VALUES
(
    'Dr. Farhana Yasmin',
    'Associate Professor & AI Researcher',
    'Dept. of Computer Science',
    'Shah Md Al Junaid demonstrates exceptional mastery in building production-ready Machine Learning pipelines and full-stack web architectures. His work on real-time face verification systems and specialized RAG applications displays deep technical rigor.',
    5,
    true
),
(
    'Tanvir Ahmed',
    'Senior Full-Stack Lead',
    'TechVerse Solutions',
    'An remarkably fast learner and proactive systems architect. Junaid''s ability to seamlessly bridge high-performance Python FastAPI microservices with modern Next.js interfaces makes him an outstanding collaborator.',
    5,
    true
),
(
    'Ayesha Rahman',
    'Product Manager',
    'Innovate AI Labs',
    'Junaid''s commitment to clean code, modular architecture, and slick user interfaces is top-notch. He reliably delivers robust end-to-end solutions ahead of schedule.',
    5,
    true
);
