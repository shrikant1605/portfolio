CREATE TABLE IF NOT EXISTS site_settings (
    key VARCHAR(100) PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO site_settings (key, value) VALUES
('resume_url', 'https://drive.google.com/file/d/1Uz-bbW-KgiqzIcm3KWy4tLWNKQQfVn43/view?usp=drive_link')
ON CONFLICT (key) DO NOTHING;
