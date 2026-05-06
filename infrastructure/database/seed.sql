-- Seed Data for AffiTrack

-- 1. SELLER
INSERT INTO users (id, name, email, password, role)
VALUES ('u_seller_1', 'Global Marketplace', 'seller@affi.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'seller');

-- 2. MARKETERS
INSERT INTO users (id, name, email, password, role)
VALUES 
('u_marketer_1', 'Alex Rivers', 'alex@marketer.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'marketer'),
('u_marketer_2', 'Sarah Smith', 'sarah@marketer.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'marketer'),
('u_marketer_3', 'Mike Johnson', 'mike@marketer.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'marketer');

-- 3. PRODUCTS
INSERT INTO products (id, seller_id, name, description, price, status)
VALUES 
('p_1', 'u_seller_1', 'Premium Hoodie', 'Soft and comfortable oversized hoodie.', 59.99, 'active'),
('p_2', 'u_seller_1', 'Wireless Earbuds', 'Noise canceling wireless earbuds.', 129.50, 'active'),
('p_3', 'u_seller_1', 'Leather Wallet', 'Handcrafted genuine leather wallet.', 45.00, 'active');

-- 4. AFFILIATE LINKS
INSERT INTO affiliate_links (id, marketer_id, product_id, unique_code, full_link)
VALUES 
('l_1', 'u_marketer_1', 'p_1', 'ALEX-HOODIE', 'http://localhost:3000/p/p_1?m=u_marketer_1'),
('l_2', 'u_marketer_2', 'p_2', 'SARAH-EARBUDS', 'http://localhost:3000/p/p_2?m=u_marketer_2'),
('l_3', 'u_marketer_3', 'p_3', 'MIKE-WALLET', 'http://localhost:3000/p/p_3?m=u_marketer_3');

-- 5. VISITS (5 visits)
INSERT INTO visits (id, marketer_id, product_id, ip_address, user_agent, device_type)
VALUES 
('v_1', 'u_marketer_1', 'p_1', '192.168.1.1', 'Mozilla/5.0', 'Desktop'),
('v_2', 'u_marketer_1', 'p_1', '192.168.1.2', 'Mozilla/5.0', 'Mobile'),
('v_3', 'u_marketer_2', 'p_2', '192.168.1.3', 'Mozilla/5.0', 'Desktop'),
('v_4', 'u_marketer_3', 'p_3', '192.168.1.4', 'Mozilla/5.0', 'Tablet'),
('v_5', 'u_marketer_1', 'p_1', '192.168.1.5', 'Mozilla/5.0', 'Desktop');

-- 6. ADD TO CART (2 events)
INSERT INTO add_to_cart (id, marketer_id, product_id, session_id)
VALUES 
('atc_1', 'u_marketer_1', 'p_1', 'sess_abc123'),
('atc_2', 'u_marketer_2', 'p_2', 'sess_def456');

-- 7. PURCHASES (1 purchase)
INSERT INTO purchases (id, marketer_id, product_id, order_id, amount, commission, payment_status)
VALUES ('pur_1', 'u_marketer_1', 'p_1', 'ORD-2026-001', 59.99, 6.00, 'paid');

-- 8. COMMISSIONS (1 generated from purchase)
INSERT INTO commissions (id, marketer_id, purchase_id, commission_amount, payout_status)
VALUES ('comm_1', 'u_marketer_1', 'pur_1', 6.00, 'unpaid');
