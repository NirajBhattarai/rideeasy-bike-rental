-- RideEasy sample data. DEMO ONLY: these accounts have published passwords.
--   admin@rideeasy.local    / Admin@12345   (role: admin)
--   customer@rideeasy.local / Customer@123  (role: customer)
-- Never load this file into a real production database.

INSERT INTO users (name, email, password_hash, role) VALUES
  ('RideEasy Admin', 'admin@rideeasy.local', '$2b$10$EzF4ynExZFAFKnCEOYcnb.A7bKJL1rpiEa.lFNmDHkghJdQPXW1Ta', 'admin'),
  ('Demo Customer', 'customer@rideeasy.local', '$2b$10$/s.9x1LXzUVqpm01aT.C3erk4/2om7OlGERT54OMzf5GlQHBm4zH6', 'customer');

INSERT INTO categories (name, description) VALUES
  ('City', 'Comfortable upright bikes for short trips around town'),
  ('Mountain', 'Front-suspension bikes for trails and rough roads'),
  ('Electric', 'Pedal-assist e-bikes for longer distances and hills'),
  ('Kids', 'Smaller frames for riders aged 6 to 12');

INSERT INTO bikes (name, category_id, description, hourly_rate, daily_rate, status) VALUES
  ('City Cruiser 01', 1, '7-speed, basket, front and rear lights', 5.00, 30.00, 'available'),
  ('City Cruiser 02', 1, '7-speed, basket, front and rear lights', 5.00, 30.00, 'available'),
  ('Urban Commuter', 1, 'Lightweight single-speed, ideal for flat routes', 4.50, 25.00, 'available'),
  ('Trail Blazer', 2, '21-speed, 100 mm front suspension', 8.00, 50.00, 'available'),
  ('Ridge Runner', 2, '27-speed, hydraulic disc brakes', 9.00, 55.00, 'maintenance'),
  ('E-Glide 500', 3, '500 Wh battery, about 60 km range', 12.00, 70.00, 'available'),
  ('E-Glide 700', 3, '700 Wh battery, about 90 km range', 14.00, 80.00, 'available'),
  ('Junior Explorer', 4, '20-inch wheels, 6-speed', 3.00, 15.00, 'available');

-- One upcoming reservation for the demo customer, so "My reservations" is not empty.
INSERT INTO reservations (user_id, bike_id, start_time, end_time, total_price, status) VALUES
  (2, 1, NOW() + INTERVAL '1 day', NOW() + INTERVAL '1 day 3 hours', 15.00, 'reserved');
