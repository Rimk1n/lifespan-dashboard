-- Create life_expectancy table
CREATE TABLE IF NOT EXISTS life_expectancy (
    id SERIAL PRIMARY KEY,
    country VARCHAR(100) NOT NULL UNIQUE,
    life_expectancy DECIMAL(4,1) NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert seed data
INSERT INTO life_expectancy (country, life_expectancy) VALUES
    ('World Average', 73.4),
    ('Kazakhstan', 74.4),
    ('USA', 77.3),
    ('Germany', 81.6),
    ('Japan', 84.8),
    ('Russia', 71.6),
    ('China', 78.6),
    ('India', 70.1),
    ('Brazil', 74.0),
    ('UK', 81.3),
    ('France', 82.5),
    ('Canada', 82.8),
    ('Australia', 83.3),
    ('Spain', 83.5),
    ('Italy', 83.6),
    ('Sweden', 83.5),
    ('Norway', 83.2),
    ('Switzerland', 84.0),
    ('Singapore', 84.1),
    ('South Korea', 84.1),
    ('Mexico', 74.8),
    ('Turkey', 78.5),
    ('Poland', 77.7),
    ('Ukraine', 71.3),
    ('Belarus', 73.2),
    ('Uzbekistan', 73.8),
    ('Kyrgyzstan', 71.9),
    (' Tajikistan', 71.6),
    ('Turkmenistan', 68.2),
    ('Georgia', 77.2)
ON CONFLICT (country) DO UPDATE SET 
    life_expectancy = EXCLUDED.life_expectancy,
    updated_at = CURRENT_TIMESTAMP;