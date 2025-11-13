-- app_userを作成
CREATE USER app_user WITH PASSWORD 'password123';

-- public schemaへのアクセス権限を付与
GRANT USAGE ON SCHEMA public TO app_user;

-- テーブル作成
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    tenant_id INTEGER NOT NULL,
    product_name TEXT NOT NULL,
    amount INTEGER NOT NULL
);

-- RLS有効化
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- ポリシー作成
CREATE POLICY tenant_policy ON orders
FOR ALL
USING (tenant_id = current_setting('app.current_tenant', true)::INTEGER);

-- app_userに権限付与
GRANT SELECT, INSERT, UPDATE, DELETE ON orders TO app_user;
GRANT USAGE, SELECT ON SEQUENCE orders_id_seq TO app_user;

-- テストデータ投入
INSERT INTO orders (tenant_id, product_name, amount) VALUES
  (1, 'Product A', 100),
  (1, 'Product B', 200),
  (1, 'Product C', 150),
  (2, 'Product D', 300),
  (2, 'Product E', 400),
  (2, 'Product F', 250),
  (3, 'Product G', 500),
  (3, 'Product H', 600);
