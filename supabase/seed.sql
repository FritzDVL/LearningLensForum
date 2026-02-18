-- Seed Data for Society Protocol Forum
-- Populates the initial hierarchy from ExampleUI.md

DO $$
DECLARE
    gen_soc_id UUID;
    partner_id UUID;
    levels_id UUID;
    tech_id UUID;
    other_id UUID;
    local_id UUID;
BEGIN
    -- 1. Create Root Categories
    INSERT INTO root_categories (name, description, display_order)
    VALUES ('GENERAL DISCUSSION', 'Society Protocol Discussion & Help', 1)
    RETURNING id INTO gen_soc_id;

    INSERT INTO root_categories (name, description, display_order)
    VALUES ('PARTNER COMMUNITIES', 'Discussion about SP partner communities and social proof', 2)
    RETURNING id INTO partner_id;

    INSERT INTO root_categories (name, description, display_order)
    VALUES ('FUNCTIONS (VALUE SYSTEM)', 'Economic Game Theory, Levels, and Parenting', 3)
    RETURNING id INTO levels_id;

    -- THE GATED SECTION
    INSERT INTO root_categories (name, description, is_gated, is_encrypted, display_order)
    VALUES ('SOCIETY PROTOCOL TECHNICAL SECTION', 'Architecture, Proof of Hunt, and Cryptography', TRUE, TRUE, 4)
    RETURNING id INTO tech_id;

    INSERT INTO root_categories (name, description, display_order)
    VALUES ('OTHER TOPICS', 'Meta, Politics, and Off-topic', 5)
    RETURNING id INTO other_id;

    INSERT INTO root_categories (name, description, display_order)
    VALUES ('LOCAL', 'Various Languages for regions', 6)
    RETURNING id INTO local_id;

    -- 2. Create Sub-Categories (General)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (gen_soc_id, 'Beginners & Help', '0x7c86a0FCE84528cB90faF8394D3439cDCd48a69a'),
    (gen_soc_id, 'Web4 Concepts', '0x70d9e6D753717353c814C77aa8a860C0A3c0c256'),
    (gen_soc_id, 'Web3 Outpost', '0x4c99061F02d9bAB31cE2B6a8646642173e36e3D4'),
    (gen_soc_id, 'DAO Governance', '0x1111000400000000000000000000000000001004');

    -- 2.1 Partner Communities
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (partner_id, 'General Discussion', '0x44C171f2ADc2b12F3dB124abC21fe53731072DC7'),
    (partner_id, 'Announcements', '0x1837523A5921968cF9113B541d621BfFa0c9fb2E'),
    (partner_id, 'Network State Communities', '0x21B212Ed66CeD5479396315ef788b97b071d891A'),
    (partner_id, 'Partner Badges & SPEC', '0xF9B6D91018E364D1F805488f46C03cfFaD0820d6');

    -- 3. Create Sub-Categories (Technical - Gated)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (tech_id, 'General Architecture Discussion', '0x4444000100000000000000000000000000004001'),
    (tech_id, 'State Machine', '0x4444000200000000000000000000000000004002'),
    (tech_id, 'Account System', '0x4444000300000000000000000000000000004003'),
    (tech_id, 'Consensus (Proof of Hunt)', '0x4444000400000000000000000000000000004004'),
    (tech_id, 'Security', '0x4444000500000000000000000000000000004005'),
    (tech_id, 'Cryptography', '0x4444000600000000000000000000000000004006');

    -- 4. Create Sub-Categories (Functions)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (levels_id, 'Economic Game Theory', '0x51336141C44838c5657EAA3004dE8f92E23597C1'),
    (levels_id, 'Function Ideas', '0xd5487eA18e9049e1977EA6Ef2dba890B1Bf511a5'),
    (levels_id, 'Hunting', '0xd380F727681091B11080dA6244A79f928408F37C'),
    (levels_id, 'Property', '0x69c64cC29f6845Ab0bFD113E73a3b5cA4288DE4d'),
    (levels_id, 'Parenting', '0x8b83c64265b71A3745A744E83F39Ee8D353496f0'),
    (levels_id, 'Governance', '0x9929116d505EAC9788A9CD66764d347f135479FE'),
    (levels_id, 'Organizations', '0xd6555f772f4307c200dedAb0549900dA7E244C82'),
    (levels_id, 'Curation', '0x408dab722a3774215a43BF9dc66d8A3524B0Aff9'),
    (levels_id, 'Farming', '0xb7140FB035cD96AA44F2273C65F02d4bAACE2f48'),
    (levels_id, 'Portal', '0xeDa10585df116b9F8D854B8fb05A933c9daAFB8C'),
    (levels_id, 'Communication', '0xB4949Ffb24C1Ea6b26442F3b6962CD697E1d0561');

    -- 5. Create Sub-Categories (Others)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (other_id, 'Meta-discussion', '0x2aBFcf84cc82C4A3bBF0493Ab5468992812fC90c'),
    (other_id, 'Politics & Society', '0x8c23479Fb235630C5B32cE6a6308d922d4ab6ca4'),
    (other_id, 'Economics', '0x9Bc308a2722Dce24Fe3F86bC095b41D417BB83cD'),
    (other_id, 'Cryptocurrencies & Web3', '0xd564Aaf85158c3D494f7efA2f7F3aD85f5BBBf01'),
    (other_id, 'Off-topic', '0x0E3e5206B0dF562F460CcF37D9Cb359704C6eB08');

    -- 6. Create Sub-Categories (Local) - These are sovereign LENS GROUPS
    INSERT INTO sub_categories (root_category_id, name, lens_group_address) VALUES 
    (local_id, 'العربية (Arabic)', '0x6666000100000000000000000000000000006001'),
    (local_id, 'Español (Spanish)', '0x6666000200000000000000000000000000006002'),
    (local_id, '中文 (Chinese)', '0x6666000300000000000000000000000000006003');

END $$;
