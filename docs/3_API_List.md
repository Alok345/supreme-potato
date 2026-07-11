# Core API List (RESTful)
## Justice & Public Safety Intelligence Platform (JPSIP)

This document lists the core APIs (300+ in production, here is the foundational subset for the 7 microservices).

### 1. Auth Service (`/api/v1/auth`)
- `POST /register` - Register a new user (Citizen).
- `POST /login` - Authenticate and return JWT token.
- `POST /logout` - Invalidate current session.
- `GET /me` - Get current user profile.
- `PUT /me` - Update profile.
- `GET /roles` - List all roles (Admin only).

### 2. User & Employee Service (`/api/v1/users`)
- `GET /` - List all users (Admin).
- `GET /:id` - Get specific user.
- `POST /employees` - Register a new police/court employee.
- `GET /employees/:stationId` - Get staff for a specific station.

### 3. FIR Service (`/api/v1/firs`)
- `POST /` - File a new FIR.
- `GET /` - List FIRs (Role-based filtering).
- `GET /:id` - Get FIR details.
- `PUT /:id/status` - Update FIR status (e.g., Pending -> Verified).
- `GET /:id/blockchain-verify` - Verify the FIR hash against Hyperledger.

### 4. Case Management Service (`/api/v1/cases`)
- `POST /` - Create a case from a verified FIR.
- `GET /` - List active cases for IO.
- `GET /:id` - Get case details.
- `PUT /:id/status` - Update case status.
- `POST /:id/diary` - Add an entry to the case diary.
- `GET /:id/diary` - Get case diary entries.

### 5. Evidence Service (`/api/v1/evidence`)
- `POST /` - Upload evidence file (generates hash, stores to cloud).
- `GET /case/:caseId` - List all evidence for a specific case.
- `GET /:id/verify` - Verify evidence integrity on the blockchain.

### 6. Court & Lawyer Service (`/api/v1/court`)
- `POST /cases` - Register a court case.
- `GET /cases/pending` - List pending cases.
- `POST /hearings` - Schedule a new hearing.
- `GET /cases/:id/hearings` - Get hearing history.
- `GET /lawyers/recommend` - Get AI recommendations for lawyers based on case type.

### 7. Asset Management Service (`/api/v1/assets`)
- `POST /` - Register a new police asset.
- `GET /station/:stationId` - Inventory for a station.
- `POST /scan` - Update asset location/status via barcode scan.

### 8. Challan & Payment Service (`/api/v1/payments`)
- `POST /challans` - Issue a traffic challan.
- `GET /challans/user/:userId` - Get citizen's pending challans.
- `POST /pay` - Process payment via gateway.
- `GET /receipt/:paymentId` - Download payment receipt.

### 9. AI Service (Python FastAPI) (`/api/v1/ai`)
- `POST /chat` - Send a message to the Llama AI assistant.
- `POST /vision/analyze-evidence` - Upload image for YOLO analysis (detect objects/plates).
- `POST /cyber/scan-text` - NLP classification for threat scoring.

### 10. Cyber Crime Intelligence Service (`/api/v1/cyber`)
- `POST /report` - Report a cyber incident or suspicious URL.
- `GET /threats/active` - Dashboard data for current threat levels.
