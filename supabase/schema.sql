CREATE TABLE MEMBERSHIP_TYPE ( 
    Type_ID INT PRIMARY KEY, 
    Title VARCHAR(50) NOT NULL, 
    Annual_Fee DECIMAL(10, 2) NOT NULL, 
    Max_Plots INT NOT NULL 
); 

CREATE TABLE LOCATION ( 
    Zip_Code VARCHAR(10) PRIMARY KEY, 
    City VARCHAR(50) NOT NULL 
); 

CREATE TABLE MEMBER ( 
    Member_ID INT PRIMARY KEY, 
    First_Name VARCHAR(50) NOT NULL, 
    Last_Name VARCHAR(50) NOT NULL, 
    Phone VARCHAR(15), 
    Email VARCHAR(100) UNIQUE NOT NULL, 
    Street_Address VARCHAR(150), 
    Zip_Code VARCHAR(10), 
    Join_Date DATE, 
    Type_ID INT, 
    FOREIGN KEY (Type_ID) REFERENCES MEMBERSHIP_TYPE(Type_ID), 
    FOREIGN KEY (Zip_Code) REFERENCES LOCATION(Zip_Code) 
); 

CREATE TABLE GARDEN_PLOT ( 
    Plot_ID INT PRIMARY KEY, 
    Zone_Code VARCHAR(10) NOT NULL, 
    Size_SqFt DECIMAL(10, 2) NOT NULL, 
    Sunlight_Condition VARCHAR(20), 
    Status VARCHAR(20) DEFAULT 'Available' 
); 

CREATE TABLE LEASE_AGREEMENT ( 
    Lease_ID INT PRIMARY KEY, 
    Start_Date DATE NOT NULL, 
    End_Date DATE NOT NULL, 
    Total_Cost DECIMAL(10, 2), 
    Member_ID INT, 
    Plot_ID INT UNIQUE, 
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID), 
    FOREIGN KEY (Plot_ID) REFERENCES GARDEN_PLOT(Plot_ID) 
); 

CREATE TABLE TOOL ( 
    Tool_ID INT PRIMARY KEY, 
    Tool_Name VARCHAR(50) NOT NULL, 
    Category VARCHAR(50), 
    Condition_Status VARCHAR(20), 
    Purchase_Date DATE 
); 

CREATE TABLE TOOL_RENTAL ( 
    Rental_ID INT PRIMARY KEY, 
    Checkout_Time TIMESTAMP NOT NULL, 
    Return_Time TIMESTAMP, 
    Due_Date TIMESTAMP NOT NULL, 
    Member_ID INT, 
    Tool_ID INT, 
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID), 
    FOREIGN KEY (Tool_ID) REFERENCES TOOL(Tool_ID) 
); 

CREATE TABLE CROP_CATALOG ( 
    Crop_ID INT PRIMARY KEY, 
    Scientific_Name VARCHAR(100), 
    Crop_Name VARCHAR(100) NOT NULL, 
    Season VARCHAR(50), 
    Avg_Maturation_Days INT 
); 

CREATE TABLE HARVEST_LOG ( 
    Log_ID INT PRIMARY KEY, 
    Harvest_Date DATE NOT NULL, 
    Weight_KG DECIMAL(10, 2), 
    Quality_Rating INT, 
    Member_ID INT, 
    Plot_ID INT, 
    Crop_ID INT, 
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID), 
    FOREIGN KEY (Plot_ID) REFERENCES GARDEN_PLOT(Plot_ID), 
    FOREIGN KEY (Crop_ID) REFERENCES CROP_CATALOG(Crop_ID) 
); 

CREATE TABLE EVENT ( 
    Event_ID INT PRIMARY KEY, 
    Title VARCHAR(100) NOT NULL, 
    Date_Time TIMESTAMP NOT NULL, 
    Description TEXT, 
    Capacity INT 
); 

CREATE TABLE EVENT_REGISTRATION ( 
    Reg_ID INT PRIMARY KEY, 
    Reg_Date DATE DEFAULT CURRENT_DATE, 
    Status VARCHAR(20) DEFAULT 'Registered', 
    Member_ID INT, 
    Event_ID INT, 
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID), 
    FOREIGN KEY (Event_ID) REFERENCES EVENT(Event_ID) 
);
