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
    (levels_id, 'Function Ideas', '0x3333000200000000000000000000000000003002'),
    (levels_id, 'Hunting', '0x3333000300000000000000000000000000003003'),
    (levels_id, 'Property', '0x3333000400000000000000000000000000003004'),
    (levels_id, 'Parenting', '0x3333000500000000000000000000000000003005'),
    (levels_id, 'Governance', '0x3333000600000000000000000000000000003006'),
    (levels_id, 'Organizations', '0x3333000700000000000000000000000000003007'),
    (levels_id, 'Curation', '0x3333000800000000000000000000000000003008'),
    (levels_id, 'Farming', '0x3333000900000000000000000000000000003009'),
    (levels_id, 'Portal', '0x3333001000000000000000000000000000003010'),
    (levels_id, 'Communication', '0x3333001100000000000000000000000000003011');

    -- 5. Create Sub-Categories (Others)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (other_id, 'Meta-discussion', '0x5555000100000000000000000000000000005001'),
    (other_id, 'Politics & Society', '0x5555000200000000000000000000000000005002'),
    (other_id, 'Economics', '0x5555000300000000000000000000000000005003'),
    (other_id, 'Cryptocurrencies & Web3', '0x5555000400000000000000000000000000005004'),
    (other_id, 'Off-topic', '0x5555000500000000000000000000000000005005');

    -- 6. Create Sub-Categories (Local)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (local_id, 'العربية (Arabic)', '0x6666000100000000000000000000000000006001'),
    (local_id, 'Español (Spanish)', '0x6666000200000000000000000000000000006002'),
    (local_id, '中文 (Chinese)', '0x6666000300000000000000000000000000006003');

END $$;
