# Software Requirements Specification (SRS)
## Justice & Public Safety Intelligence Platform (JPSIP)

### 1. Introduction
**1.1 Purpose**
The purpose of this document is to outline the requirements for the Justice & Public Safety Intelligence Platform (JPSIP). JPSIP is an enterprise-grade, microservices-based system designed to unify police investigation, FIR management, court workflow, evidence management, and cyber threat intelligence into a single cohesive ecosystem.

**1.2 Scope**
The system will provide role-based access for Citizens, Police Officers, Station Admins, Lawyers, Judges, and System Admins. It will feature AI-driven assistance, blockchain-based evidence verification, and complete integration across 11 core modules.

### 2. Overall Description
**2.1 User Roles**
- **Citizen:** File FIRs, track case status, upload documents, pay challans, request lawyers.
- **Police Officer:** Register FIRs, manage investigations, upload evidence, update case diaries, track assets.
- **Police Station Admin:** Manage vehicles, weapons, equipment, and station staff.
- **Lawyer:** View assigned cases, manage client documents, track court dates.
- **Judge/Court Staff:** Manage case hearings, verify blockchain evidence, upload judgments.
- **System Admin:** Manage user access, audit logs, and system security.

### 3. Core Modules (Functional Requirements)

**3.1 Module 1: FIR Management System**
- Allow citizens to file complaints online.
- Police verification and official FIR registration.
- Automatic assignment of Investigation Officer (IO).
- Immutable logging of FIR creation (Blockchain integration).

**3.2 Module 2: Police Investigation Management**
- Digital case diary for daily investigation logs.
- Suspect and witness management.
- Evidence collection tracking.
- Timeline visualization from FIR to Charge Sheet.

**3.3 Module 3: Evidence Management + Blockchain**
- Secure upload of digital evidence (images, documents, videos).
- Automatic generation of cryptographic hash for uploaded files.
- Storage of hash on a Blockchain (Hyperledger Fabric) to prevent tampering.
- Integration with Court module for judge verification.

**3.4 Module 4: Court Case Management**
- Registration of cases moving from investigation to trial.
- Scheduling of hearing dates and judge assignment.
- Dashboard analytics (Pending, Disposed cases).

**3.5 Module 5: Lawyer Assignment Engine (AI-Based)**
- AI algorithm to recommend lawyers based on case type, location, and lawyer experience.

**3.6 Module 6: Challan & Court Payment**
- Integration with external Payment Gateways (Razorpay simulation).
- Processing of traffic challans and court fees.
- Automated receipt generation and transaction logging.

**3.7 Module 7: Asset Management**
- Barcode generation for police assets (vehicles, weapons, computers).
- Scanning mechanism to update asset status and location.
- Inventory tracking for Police Station Admins.

**3.8 Module 8: Lost Phone Case Management**
- Citizen reporting of lost phones with IMEI registration.
- Automated generation of investigation requests to telecom authorities.
- Recovery status tracking workflow.

**3.9 Module 9: Cyber Crime Intelligence (AI-Assisted)**
- NLP-based monitoring of reported malicious content.
- Risk scoring for cyber threats.
- Keyword and threat indicator detection.

**3.10 Module 10: AI Assistant**
- RAG-based (Retrieval-Augmented Generation) chat assistant for government officers.
- Ability to query system data (e.g., "Show pending cyber crime cases").

**3.11 Module 11: YOLO Computer Vision**
- Image analysis for evidence (detecting number plates, objects).
- CCTV analytics for incident detection.

### 4. Non-Functional Requirements
**4.1 Performance:** The API response time must be under 200ms for standard queries (utilizing Redis caching).
**4.2 Security:** JWT-based authentication, RBAC (Role-Based Access Control), HTTPS, and AES-256 encryption for sensitive data.
**4.3 Scalability:** Dockerized microservices deployed on Kubernetes with Horizontal Pod Autoscaling (HPA).
**4.4 Availability:** 99.9% uptime architecture utilizing load balancers and database replication.
