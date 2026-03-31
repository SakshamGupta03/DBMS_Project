-- Insert Locations
INSERT INTO LOCATION (Zip_Code, City) VALUES
('10001', 'New York'),
('10002', 'New York'),
('90001', 'Los Angeles'),
('90002', 'Los Angeles'),
('60601', 'Chicago');

-- Insert Membership Types
INSERT INTO MEMBERSHIP_TYPE (Type_ID, Title, Annual_Fee, Max_Plots) VALUES
(1, 'Basic', 50.00, 1),
(2, 'Standard', 100.00, 2),
(3, 'Premium', 200.00, 5);

-- Insert Members
INSERT INTO MEMBER (Member_ID, First_Name, Last_Name, Phone, Email, Street_Address, Zip_Code, Join_Date, Type_ID) VALUES
(1, 'Alice', 'Smith', '555-0101', 'alice@example.com', '123 Elm St', '10001', '2025-01-15', 2),
(2, 'Bob', 'Jones', '555-0102', 'bob@example.com', '456 Oak St', '10002', '2025-02-20', 1),
(3, 'Charlie', 'Brown', '555-0103', 'charlie@example.com', '789 Pine St', '90001', '2025-03-05', 3),
(4, 'Diana', 'Prince', '555-0104', 'diana@example.com', '321 Maple St', '60601', '2025-03-10', 2);

-- Insert Garden Plots
INSERT INTO GARDEN_PLOT (Plot_ID, Zone_Code, Size_SqFt, Sunlight_Condition, Status) VALUES
(101, 'North-A', 50.00, 'Full Sun', 'Leased'),
(102, 'North-A', 50.00, 'Partial Shade', 'Available'),
(103, 'South-B', 75.00, 'Full Sun', 'Leased'),
(104, 'South-B', 100.00, 'Shade', 'Maintenance'),
(105, 'East-C', 50.00, 'Full Sun', 'Leased');

-- Insert Lease Agreements
INSERT INTO LEASE_AGREEMENT (Lease_ID, Start_Date, End_Date, Total_Cost, Member_ID, Plot_ID) VALUES
(1, '2025-04-01', '2025-10-31', 100.00, 1, 101),
(2, '2025-04-01', '2025-10-31', 150.00, 3, 103),
(3, '2025-05-01', '2025-11-30', 100.00, 4, 105);

-- Insert Tools
INSERT INTO TOOL (Tool_ID, Tool_Name, Category, Condition_Status, Purchase_Date) VALUES
(1, 'Heavy Duty Wheelbarrow', 'Transport', 'Good', '2024-01-10'),
(2, 'Hand Trowel', 'Hand Tool', 'Excellent', '2024-05-22'),
(3, 'Rototiller (Gas)', 'Power Tool', 'Needs Repair', '2023-11-15'),
(4, 'Garden Hose 50ft', 'Watering', 'Good', '2024-03-30');

-- Insert Tool Rentals
INSERT INTO TOOL_RENTAL (Rental_ID, Checkout_Time, Return_Time, Due_Date, Member_ID, Tool_ID) VALUES
(1, '2025-04-10 09:00:00', '2025-04-10 17:00:00', '2025-04-11 17:00:00', 1, 1),
(2, '2025-04-15 10:30:00', NULL, '2025-04-17 17:00:00', 2, 2);

-- Insert Crop Catalog
INSERT INTO CROP_CATALOG (Crop_ID, Scientific_Name, Crop_Name, Season, Avg_Maturation_Days) VALUES
(1, 'Solanum lycopersicum', 'Tomato', 'Summer', 80),
(2, 'Lactuca sativa', 'Lettuce', 'Spring/Summer', 60),
(3, 'Daucus carota', 'Carrot', 'Spring/Fall', 70),
(4, 'Ocimum basilicum', 'Basil', 'Summer', 45);

-- Insert Harvest Logs
INSERT INTO HARVEST_LOG (Log_ID, Harvest_Date, Weight_KG, Quality_Rating, Member_ID, Plot_ID, Crop_ID) VALUES
(1, '2025-07-20', 5.5, 5, 1, 101, 1),
(2, '2025-06-15', 2.0, 4, 1, 101, 2),
(3, '2025-08-05', 10.0, 5, 3, 103, 1);

-- Insert Events
INSERT INTO EVENT (Event_ID, Title, Date_Time, Description, Capacity) VALUES
(1, 'Spring Cleanup Drive', '2025-03-25 09:00:00', 'Community effort to prepare garden beds for the spring season.', 50),
(2, 'Composting Workshop', '2025-04-05 14:00:00', 'Learn the basics of creating and maintaining a compost bin.', 30);

-- Insert Event Registrations
INSERT INTO EVENT_REGISTRATION (Reg_ID, Reg_Date, Status, Member_ID, Event_ID) VALUES
(1, '2025-03-01', 'Registered', 1, 1),
(2, '2025-03-05', 'Registered', 2, 1),
(3, '2025-03-10', 'Registered', 3, 2),
(4, '2025-03-12', 'Cancelled', 4, 2);
