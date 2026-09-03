-- ========================================================
-- Supabase Schema & Seed Script for Application Marketplace
-- ========================================================

-- 1. Create the marketplace_apps table
CREATE TABLE IF NOT EXISTS marketplace_apps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'AI & ML', -- 'AI & ML', 'Mobile Apps', 'Web Apps', 'Dev Tools', 'Utilities', 'Campus'
    platform TEXT NOT NULL DEFAULT 'Web PWA', -- 'Android APK', 'Web PWA', 'Desktop', 'CLI / Docker', 'Cross-Platform'
    version TEXT NOT NULL DEFAULT '1.0.0',
    size TEXT NOT NULL DEFAULT '12 MB',
    downloads TEXT NOT NULL DEFAULT '1,000+',
    rating NUMERIC(2, 1) NOT NULL DEFAULT 4.9,
    review_count INTEGER NOT NULL DEFAULT 42,
    icon_url TEXT,
    banner_url TEXT,
    screenshots TEXT[] DEFAULT '{}',
    features TEXT[] DEFAULT '{}',
    tags TEXT[] DEFAULT '{}',
    apk_url TEXT,
    live_url TEXT,
    github_url TEXT,
    featured BOOLEAN DEFAULT false,
    is_editors_choice BOOLEAN DEFAULT false,
    content_rating TEXT DEFAULT 'Everyone',
    changelog JSONB DEFAULT '{"version": "1.0.0", "date": "2025-01-01", "notes": ["Initial production release"]}',
    reviews JSONB DEFAULT '[]',
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE marketplace_apps ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all marketplace apps
CREATE POLICY "Allow public read access to marketplace_apps"
    ON marketplace_apps FOR SELECT
    USING (true);

-- Allow authenticated admins to insert marketplace apps
CREATE POLICY "Allow authenticated insert to marketplace_apps"
    ON marketplace_apps FOR INSERT
    WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated admins to update marketplace apps
CREATE POLICY "Allow authenticated update to marketplace_apps"
    ON marketplace_apps FOR UPDATE
    USING (auth.role() = 'authenticated');

-- Allow authenticated admins to delete marketplace apps
CREATE POLICY "Allow authenticated delete to marketplace_apps"
    ON marketplace_apps FOR DELETE
    USING (auth.role() = 'authenticated');

-- 3. Create indices for faster searches & filtering
CREATE INDEX IF NOT EXISTS idx_marketplace_apps_category ON marketplace_apps(category);
CREATE INDEX IF NOT EXISTS idx_marketplace_apps_platform ON marketplace_apps(platform);
CREATE INDEX IF NOT EXISTS idx_marketplace_apps_featured ON marketplace_apps(featured);
CREATE INDEX IF NOT EXISTS idx_marketplace_apps_sort_order ON marketplace_apps(sort_order);

-- 4. Seed Data for Marketplace Apps
INSERT INTO marketplace_apps (
    title,
    slug,
    tagline,
    description,
    category,
    platform,
    version,
    size,
    downloads,
    rating,
    review_count,
    icon_url,
    banner_url,
    screenshots,
    features,
    tags,
    apk_url,
    live_url,
    github_url,
    featured,
    is_editors_choice,
    content_rating,
    changelog,
    reviews,
    sort_order
) VALUES
(
    'DeepShield AI',
    'deepshield-ai',
    'Cloud-Native Zero-Day Malware & Adversarial Attack Detector',
    'DeepShield AI is an intelligent endpoint and cloud-native security sentinel powered by parallel multi-task transformers. It dynamically inspects binary opcodes, system call trees, and API execution patterns in real time to intercept zero-day malware before payload detonation. Includes zero-trust network integration and automated mitigation.',
    'AI & ML',
    'Web PWA',
    '2.4.0',
    '28 MB',
    '15,400+',
    4.9,
    148,
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=256&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&auto=format&fit=crop&q=80'
    ],
    ARRAY[
        'Sub-3.2ms latency inference per API microservice hook',
        'FGSM & JSMA adversarial gradient perturbation defense',
        'Automated quarantine sandbox with memory dumps',
        'Exportable STIX 2.1 threat intelligence feeds',
        'Interactive heuristic analytics dashboard'
    ],
    ARRAY['AI', 'Cybersecurity', 'Zero-Day', 'PyTorch', 'FastAPI'],
    NULL,
    'https://github.com/MugdhoandMuntaha',
    'https://github.com/MugdhoandMuntaha',
    true,
    true,
    'Everyone (Devs & SecOps)',
    '{"version": "2.4.0", "date": "2025-11-20", "notes": ["Upgraded opcode transformer weights to v4 model", "Decreased false positive rate by 42%", "Added Kubernetes DaemonSet helm charts"]}',
    '[{"user": "Alex Chen", "rating": 5, "date": "2025-12-02", "comment": "Phenomenal zero-day detection engine. Tested with sample ransomware payloads in our isolated staging cluster, caught 100% of variants!"}, {"user": "Farhan Kabir", "rating": 5, "date": "2025-11-28", "comment": "The real-time graph visualization and sub-4ms response time is mindblowing."}]',
    1
),
(
    'BAUST Campus Connect',
    'baust-campus-connect',
    'All-in-One Student Portal, Schedule & Notice Companion',
    'The premier mobile companion for students and faculty at Bangladesh Army University of Science and Technology (BAUST). Features automated class routine syncing, live exam notices, CGPA target simulator, fee tracking, faculty directories, and offline syllabus access.',
    'Mobile Apps',
    'Android APK',
    '3.1.2',
    '18 MB',
    '8,500+',
    4.8,
    312,
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=256&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&auto=format&fit=crop&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80'
    ],
    ARRAY[
        'Biometric authentication (Fingerprint & Face Unlock)',
        'Push notifications for semester class cancellations & exam alerts',
        'Interactive dynamic timetable with room navigation',
        'Offline PDF syllabus and past question paper archive',
        'Grade point average (CGPA) forecast calculator'
    ],
    ARRAY['Flutter', 'Android', 'Dart', 'BAUST', 'Firebase', 'SQLite'],
    'https://github.com/MugdhoandMuntaha',
    'https://github.com/MugdhoandMuntaha',
    'https://github.com/MugdhoandMuntaha',
    true,
    true,
    'Everyone (Students & Faculty)',
    '{"version": "3.1.2", "date": "2026-01-15", "notes": ["Added Department of CSE Spring 2026 routine updates", "Optimized SQLite local database cache for offline launch", "Refreshed Material You dark mode palette"]}',
    '[{"user": "Tanvir Hasan (BAUST CSE)", "rating": 5, "date": "2026-02-01", "comment": "A lifesaver for every BAUSTian. The instant notification when an afternoon class is rescheduled saved me multiple times!"}, {"user": "Nusrat Jahan", "rating": 5, "date": "2026-01-22", "comment": "The CGPA forecast tool is accurate to the decimal. Clean UI and battery efficient."}]',
    2
),
(
    'NeuroVision MRI',
    'neurovision-mri',
    'Adaptive Swarm U-Net for Brain Glioma Segmentation',
    'Clinical-grade web-based workstation for automatic volumetric segmentation of brain tumors from multi-modal MRI scans (T1, T1Gd, T2, and FLAIR). Utilizes AHM-SSO hybrid particle optimization to tune attention gating dynamically, yielding 0.912 Dice score accuracy on BraTS benchmark.',
    'AI & ML',
    'Web PWA',
    '1.8.4',
    '45 MB',
    '6,200+',
    4.9,
    89,
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=256&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=1200&auto=format&fit=crop&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80'
    ],
    ARRAY[
        'Full 3D slice visualization with axial, coronal, and sagittal cross-sections',
        'Automated Dice Similarity Coefficient & Hausdorff distance calculation',
        'DICOM / NIfTI (.nii.gz) format parsing in-browser via WebAssembly',
        'HIPAA-compliant zero-upload client-side processing mode',
        'Exportable volumetric tumor progression reports'
    ],
    ARRAY['AI', 'Medical Imaging', 'PyTorch', 'U-Net', 'WebAssembly', 'DICOM'],
    NULL,
    'https://github.com/MugdhoandMuntaha',
    'https://github.com/MugdhoandMuntaha',
    true,
    false,
    'Everyone (Medical Researchers)',
    '{"version": "1.8.4", "date": "2025-09-10", "notes": ["Integrated multi-swarm particle optimization algorithm", "Added WebAssembly acceleration for 3D slice rendering", "Reduced memory footprint on low-spec laptops"]}',
    '[{"user": "Dr. Sarah Lindqvist", "rating": 5, "date": "2025-10-14", "comment": "The segmentation accuracy on T1Gd scans is remarkable. Excellent tool for rapid academic prototyping."}]',
    3
),
(
    'CodePulse CLI Suite',
    'codepulse-cli',
    'Terminal Developer Toolkit with AI Linter & Git Guardrails',
    'An ultra-fast CLI workstation tool built in Rust and Node.js. Automatically checks AST trees for OWASP web security vulnerabilities, automates semantic git commits, audits dependency CVEs, and benchmarks API latency directly from your terminal prompt.',
    'Dev Tools',
    'CLI / Docker',
    '4.0.1',
    '8.4 MB',
    '22,000+',
    4.9,
    410,
    'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=256&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80'
    ],
    ARRAY[
        'Instant AST analysis across JavaScript, TypeScript, Python, and Go',
        'Pre-commit git hooks preventing accidental secret / API key leaks',
        'Interactive terminal dashboard with real-time CPU & memory profiling',
        'One-click Docker container sandboxing and health monitoring',
        'Offline capability with locally embedded vulnerability rule sets'
    ],
    ARRAY['CLI', 'Rust', 'TypeScript', 'Docker', 'DevOps', 'Security'],
    NULL,
    'https://github.com/MugdhoandMuntaha',
    'https://github.com/MugdhoandMuntaha',
    false,
    true,
    'Developers',
    '{"version": "4.0.1", "date": "2026-01-08", "notes": ["Added zero-dependency single binary build for Windows/Linux/macOS", "Added automated OWASP Top 10 rule engine", "Improved pre-commit hook speed by 3x"]}',
    '[{"user": "Marcus Brody", "rating": 5, "date": "2026-01-20", "comment": "Saved our team from pushing AWS keys twice already. Super lightweight and blazing fast."}]',
    4
),
(
    'SmartResume AI Architect',
    'smartresume-ai',
    'ATS-Optimized Resume Studio & Job Semantic Matcher',
    'Craft professional, ATS-conforming engineering resumes in seconds. Analyzes job postings with vector embeddings, highlights keyword gaps, formats elegant LaTeX and PDF layouts, and tailors achievements to match top tech recruiter expectations.',
    'Web Apps',
    'Web PWA',
    '2.1.0',
    '14 MB',
    '11,900+',
    4.8,
    180,
    'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=256&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&auto=format&fit=crop&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80'
    ],
    ARRAY[
        'Instant ATS compatibility scoring against target Job Descriptions (JD)',
        'Real-time live PDF compilation with customizable typography',
        'One-click JSON Resume schema import and export',
        'Context-aware bullet point re-phrasing using action verbs',
        'Zero tracking; resume data stays securely in local browser storage'
    ],
    ARRAY['React', 'Next.js', 'Tailwind CSS', 'Vector Embeddings', 'LaTeX', 'PDF'],
    NULL,
    'https://github.com/MugdhoandMuntaha',
    'https://github.com/MugdhoandMuntaha',
    false,
    false,
    'Job Seekers & Engineers',
    '{"version": "2.1.0", "date": "2025-10-18", "notes": ["Added Harvard and Stanford modern resume templates", "Integrated ChromaDB semantic keyword matcher", "Enabled dark mode PDF preview"]}',
    '[{"user": "Sadia Akhter", "rating": 5, "date": "2025-11-04", "comment": "Got 3 interview calls within a week after restructuring my resume with SmartResume AI. Highly recommended!"}]',
    5
),
(
    'OmniSync Zero-Trust Vault',
    'omnisync-vault',
    'End-to-End Encrypted File Exchange & Real-Time Sync',
    'High-speed decentralized file transfer and ephemeral data sharing platform. Uses browser-native WebRTC DataChannels for direct peer-to-peer transfers with AES-256-GCM client-side encryption. No file ever touches an intermediary cloud server.',
    'Utilities',
    'Web PWA',
    '1.5.0',
    '9.8 MB',
    '7,100+',
    4.9,
    95,
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=256&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80'
    ],
    ARRAY[
        'Direct Peer-to-Peer transfer using WebRTC DataChannel',
        'End-to-end client-side AES-256-GCM encryption with Argon2 key derivation',
        'One-time ephemeral download links that self-destruct after expiry',
        'QR code scanning for instant PC-to-Mobile transfers without login',
        'Unlimited file sizes with stream chunking'
    ],
    ARRAY['WebRTC', 'Cryptography', 'P2P', 'Web Crypto API', 'Zero-Trust'],
    NULL,
    'https://github.com/MugdhoandMuntaha',
    'https://github.com/MugdhoandMuntaha',
    false,
    false,
    'Everyone',
    '{"version": "1.5.0", "date": "2025-12-12", "notes": ["Added WebAssembly SIMD encryption boost", "Added support for multi-peer mesh room transfers", "Implemented QR code handshake"]}',
    '[{"user": "Rahim Chowdhury", "rating": 5, "date": "2026-01-05", "comment": "Transferred a 4GB raw video from my laptop to phone in 30 seconds over local Wi-Fi. Clean, secure, and zero ads."}]',
    6
);
