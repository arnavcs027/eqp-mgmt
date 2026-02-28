-- Seed initial data for development

-- Insert sample equipment types
INSERT INTO equipment_types (name) VALUES ('HVAC');
INSERT INTO equipment_types (name) VALUES ('Electrical');
INSERT INTO equipment_types (name) VALUES ('Plumbing');
INSERT INTO equipment_types (name) VALUES ('Mechanical');
INSERT INTO equipment_types (name) VALUES ('IT Hardware');
INSERT INTO equipment_types (name) VALUES ('Safety Equipment');
INSERT INTO equipment_types (name) VALUES ('Medical');
INSERT INTO equipment_types (name) VALUES ('Kitchen');
INSERT INTO equipment_types (name) VALUES ('Vehicle');

-- Insert sample equipment
INSERT INTO equipment (name, type_id, status, last_cleaned_date) VALUES ('Main HVAC Unit', 1, 'Active', '2026-02-28');
INSERT INTO equipment (name, type_id, status, last_cleaned_date) VALUES ('Circuit Breaker Panel A', 2, 'Active', '2026-02-28');
INSERT INTO equipment (name, type_id, status, last_cleaned_date) VALUES ('Water Pump', 3, 'Inactive', '2026-01-15');
INSERT INTO equipment (name, type_id, status, last_cleaned_date) VALUES ('Conveyor Belt', 4, 'Under Maintenance', NULL);
INSERT INTO equipment (name, type_id, status, last_cleaned_date) VALUES ('Server Rack A', 5, 'Active', '2026-02-28');

-- Insert sample maintenance logs
INSERT INTO maintenance_logs (equipment_id, maintenance_date, notes, performed_by) VALUES (1, '2026-02-25', 'Regular seasonal check', 'John Smith');
INSERT INTO maintenance_logs (equipment_id, maintenance_date, notes, performed_by) VALUES (2, '2026-02-20', 'Breaker inspection', 'Sarah Johnson');
INSERT INTO maintenance_logs (equipment_id, maintenance_date, notes, performed_by) VALUES (5, '2026-02-28', 'Server maintenance', 'Mike Davis');
