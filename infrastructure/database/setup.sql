-- AffiTrack Database Schema (PostgreSQL)

-- 1. ENUM DEFINITIONS
CREATE TYPE user_role AS ENUM ('seller', 'marketer');
CREATE TYPE product_status AS ENUM ('active', 'inactive');
CREATE TYPE payment_status AS ENUM ('paid', 'pending', 'failed');
CREATE TYPE payout_status AS ENUM ('unpaid', 'paid');

-- 2. USERS TABLE
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role user_role NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- 3. PRODUCTS TABLE
CREATE TABLE products (
    id TEXT PRIMARY KEY,
    seller_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image_url TEXT,
    status product_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_seller_id ON products(seller_id);
CREATE INDEX idx_products_status ON products(status);

-- 4. AFFILIATE LINKS TABLE
CREATE TABLE affiliate_links (
    id TEXT PRIMARY KEY,
    marketer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    unique_code TEXT UNIQUE NOT NULL,
    full_link TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_links_marketer_id ON affiliate_links(marketer_id);
CREATE INDEX idx_links_product_id ON affiliate_links(product_id);
CREATE INDEX idx_links_unique_code ON affiliate_links(unique_code);

-- 5. VISITS TABLE
CREATE TABLE visits (
    id TEXT PRIMARY KEY,
    marketer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    ip_address TEXT,
    user_agent TEXT,
    device_type TEXT,
    referrer TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_visits_marketer_id ON visits(marketer_id);
CREATE INDEX idx_visits_product_id ON visits(product_id);
CREATE INDEX idx_visits_created_at ON visits(created_at);

-- 6. ADD TO CART TABLE
CREATE TABLE add_to_cart (
    id TEXT PRIMARY KEY,
    marketer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    session_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_atc_marketer_id ON add_to_cart(marketer_id);
CREATE INDEX idx_atc_product_id ON add_to_cart(product_id);
CREATE INDEX idx_atc_created_at ON add_to_cart(created_at);

-- 7. PURCHASES TABLE
CREATE TABLE purchases (
    id TEXT PRIMARY KEY,
    marketer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    order_id TEXT UNIQUE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    commission DECIMAL(10, 2) NOT NULL,
    payment_status payment_status DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_purchases_order_id ON purchases(order_id);
CREATE INDEX idx_purchases_marketer_id ON purchases(marketer_id);
CREATE INDEX idx_purchases_product_id ON purchases(product_id);

-- 8. COMMISSIONS TABLE
CREATE TABLE commissions (
    id TEXT PRIMARY KEY,
    marketer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    purchase_id TEXT NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,
    commission_amount DECIMAL(10, 2) NOT NULL,
    payout_status payout_status DEFAULT 'unpaid',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_commissions_marketer_id ON commissions(marketer_id);
CREATE INDEX idx_commissions_payout_status ON commissions(payout_status);
