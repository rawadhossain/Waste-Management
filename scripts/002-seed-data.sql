-- Insert demo admin user (password: admin123)
INSERT INTO users (email, password_hash, role, name) VALUES
('admin@wastemanagement.com', '$2a$10$rGHvXfzJvQCqWxH4VvLJqOZ1z6qQ3Qi9kWX5vJLjKvLMGvDMQq1zy', 'admin', 'Admin User'),
('driver@wastemanagement.com', '$2a$10$rGHvXfzJvQCqWxH4VvLJqOZ1z6qQ3Qi9kWX5vJLjKvLMGvDMQq1zy', 'driver', 'John Driver'),
('public@example.com', '$2a$10$rGHvXfzJvQCqWxH4VvLJqOZ1z6qQ3Qi9kWX5vJLjKvLMGvDMQq1zy', 'public', 'Public User')
ON CONFLICT (email) DO NOTHING;

-- Insert sample waste bins
INSERT INTO bins (bin_id, location, latitude, longitude, capacity, current_fill_level, status, last_emptied) VALUES
('BIN-001', 'Main Street & 1st Ave', 40.7128, -74.0060, 100, 85, 'NeedsPickup', NOW() - INTERVAL '3 days'),
('BIN-002', 'Park Avenue & 5th St', 40.7589, -73.9851, 100, 95, 'Overflowing', NOW() - INTERVAL '5 days'),
('BIN-003', 'Broadway & 42nd St', 40.7580, -73.9855, 100, 45, 'OK', NOW() - INTERVAL '1 day'),
('BIN-004', 'Madison Ave & 23rd St', 40.7425, -73.9872, 100, 70, 'NeedsPickup', NOW() - INTERVAL '2 days'),
('BIN-005', 'Lexington Ave & 68th St', 40.7687, -73.9658, 100, 30, 'OK', NOW() - INTERVAL '1 day'),
('BIN-006', '3rd Ave & 86th St', 40.7794, -73.9532, 100, 88, 'NeedsPickup', NOW() - INTERVAL '4 days'),
('BIN-007', 'Amsterdam Ave & 125th St', 40.8116, -73.9524, 100, 15, 'OK', NOW()),
('BIN-008', 'Columbus Ave & 72nd St', 40.7767, -73.9803, 100, 92, 'Overflowing', NOW() - INTERVAL '6 days')
ON CONFLICT (bin_id) DO NOTHING;
