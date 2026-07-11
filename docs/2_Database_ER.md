# Database Entity-Relationship (ER) Design
## Justice & Public Safety Intelligence Platform (JPSIP)

This document outlines the high-level database schema for the microservices. We are using **MySQL** for structured transactional data and **MongoDB** for unstructured logs, AI chats, and document metadata.

### MySQL Schemas (Core Microservices)

#### 1. Auth & User Service
```sql
CREATE TABLE roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    role_name VARCHAR(50) UNIQUE NOT NULL, -- CITIZEN, POLICE_OFFICER, ADMIN, LAWYER, JUDGE
    permissions JSON
);

CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY, -- UUID
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role_id INT,
    phone_number VARCHAR(15),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE police_stations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    station_name VARCHAR(100) NOT NULL,
    location VARCHAR(255),
    district VARCHAR(50)
);

CREATE TABLE employees (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50),
    station_id INT,
    badge_number VARCHAR(50) UNIQUE,
    designation VARCHAR(50),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (station_id) REFERENCES police_stations(id)
);
```

#### 2. FIR & Case Service
```sql
CREATE TABLE fir (
    id VARCHAR(50) PRIMARY KEY,
    complainant_id VARCHAR(50), -- Reference to users(id)
    station_id INT,
    crime_type VARCHAR(100),
    description TEXT,
    incident_location VARCHAR(255),
    incident_date DATETIME,
    status VARCHAR(50), -- PENDING, VERIFIED, ASSIGNED, CLOSED
    blockchain_hash VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (complainant_id) REFERENCES users(id),
    FOREIGN KEY (station_id) REFERENCES police_stations(id)
);

CREATE TABLE cases (
    id VARCHAR(50) PRIMARY KEY,
    fir_id VARCHAR(50),
    investigation_officer_id VARCHAR(50), -- Reference to employees(id)
    status VARCHAR(50), -- OPEN, IN_PROGRESS, CHARGESHEET_FILED, CLOSED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (fir_id) REFERENCES fir(id),
    FOREIGN KEY (investigation_officer_id) REFERENCES employees(id)
);

CREATE TABLE case_diary (
    id INT PRIMARY KEY AUTO_INCREMENT,
    case_id VARCHAR(50),
    officer_id VARCHAR(50),
    entry_date DATE,
    notes TEXT,
    FOREIGN KEY (case_id) REFERENCES cases(id),
    FOREIGN KEY (officer_id) REFERENCES employees(id)
);
```

#### 3. Evidence & Asset Service
```sql
CREATE TABLE evidence (
    id VARCHAR(50) PRIMARY KEY,
    case_id VARCHAR(50),
    uploaded_by VARCHAR(50),
    evidence_type VARCHAR(50), -- DOCUMENT, IMAGE, VIDEO, WEAPON
    description TEXT,
    blockchain_hash VARCHAR(255) NOT NULL,
    storage_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (case_id) REFERENCES cases(id),
    FOREIGN KEY (uploaded_by) REFERENCES employees(id)
);

CREATE TABLE assets (
    id VARCHAR(50) PRIMARY KEY,
    station_id INT,
    barcode VARCHAR(100) UNIQUE NOT NULL,
    asset_type VARCHAR(50), -- VEHICLE, WEAPON, COMPUTER
    status VARCHAR(50), -- AVAILABLE, ASSIGNED, MAINTENANCE
    assigned_to VARCHAR(50), -- Reference to employees(id)
    FOREIGN KEY (station_id) REFERENCES police_stations(id),
    FOREIGN KEY (assigned_to) REFERENCES employees(id)
);
```

#### 4. Court & Lawyer Service
```sql
CREATE TABLE court_cases (
    id VARCHAR(50) PRIMARY KEY,
    police_case_id VARCHAR(50),
    court_name VARCHAR(100),
    judge_name VARCHAR(100),
    status VARCHAR(50), -- HEARING, PENDING_VERDICT, DISPOSED
    FOREIGN KEY (police_case_id) REFERENCES cases(id)
);

CREATE TABLE lawyers (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50),
    specialization VARCHAR(100),
    experience_years INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE hearings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    court_case_id VARCHAR(50),
    hearing_date DATETIME,
    notes TEXT,
    next_hearing_date DATETIME,
    FOREIGN KEY (court_case_id) REFERENCES court_cases(id)
);
```

#### 5. Challan & Payment Service
```sql
CREATE TABLE challans (
    id VARCHAR(50) PRIMARY KEY,
    vehicle_number VARCHAR(20),
    violation_type VARCHAR(100),
    amount DECIMAL(10,2),
    status VARCHAR(50), -- UNPAID, PAID
    issued_by VARCHAR(50),
    issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (issued_by) REFERENCES employees(id)
);

CREATE TABLE payments (
    id VARCHAR(50) PRIMARY KEY,
    challan_id VARCHAR(50),
    amount DECIMAL(10,2),
    transaction_id VARCHAR(100),
    payment_method VARCHAR(50),
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (challan_id) REFERENCES challans(id)
);
```

### MongoDB Collections (AI & Logs)

#### 1. AI Assistant History
```json
// Collection: chat_history
{
  "_id": "ObjectId",
  "user_id": "uuid-1234",
  "session_id": "session-5678",
  "messages": [
    {
      "role": "user",
      "content": "Show pending cyber crime cases",
      "timestamp": "2023-10-27T10:00:00Z"
    },
    {
      "role": "ai",
      "content": "There are 35 high priority cases...",
      "timestamp": "2023-10-27T10:00:02Z"
    }
  ]
}
```

#### 2. System Audit Logs
```json
// Collection: audit_logs
{
  "_id": "ObjectId",
  "actor_id": "uuid-9999", // User who did the action
  "action": "UPDATE_FIR_STATUS",
  "target_resource": "fir/FIR-1002",
  "ip_address": "192.168.1.5",
  "timestamp": "2023-10-27T12:00:00Z"
}
```

#### 3. Image Analysis Results (YOLO)
```json
// Collection: image_analysis
{
  "_id": "ObjectId",
  "evidence_id": "EV-5555",
  "model_used": "YOLO-v8",
  "detections": [
    { "label": "license_plate", "confidence": 0.98, "box": [120, 45, 200, 80] },
    { "label": "weapon", "confidence": 0.85, "box": [300, 150, 400, 250] }
  ],
  "timestamp": "2023-10-27T14:00:00Z"
}
```
