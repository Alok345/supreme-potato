# High Level Design (HLD) & Microservice Architecture
## Justice & Public Safety Intelligence Platform (JPSIP)

### 1. System Architecture Diagram

```mermaid
graph TD
    Client[Angular Client] --> API_Gateway[Nginx API Gateway]
    
    API_Gateway --> Auth[Auth Service]
    API_Gateway --> FIR[FIR & Case Service]
    API_Gateway --> Evidence[Evidence Service]
    API_Gateway --> Payment[Payment Service]
    API_Gateway --> AI[Python AI Service]
    
    Auth --> MySQL[(MySQL)]
    FIR --> MySQL
    Payment --> MySQL
    
    Evidence --> Mongo[(MongoDB)]
    Evidence --> Blockchain[Hyperledger Fabric]
    
    AI --> Mongo
    AI --> Llama[Llama Model]
    AI --> YOLO[YOLOv8 Model]
    
    Auth --> Redis[(Redis Cache)]
    FIR --> Redis
    
    FIR --> RMQ[RabbitMQ]
    RMQ --> Notification[Notification Service]
```

### 2. Microservice Folder Structure (Monorepo Strategy)

We will use a monorepo approach for easier local development while maintaining separate microservices.

```text
/e/govt_project
│
├── .github/                   # CI/CD workflows
├── docs/                      # Architecture and planning documents (SRS, ER, HLD)
├── infrastructure/            # Kubernetes YAMLs, Helm charts, Terraform
│
├── docker-compose.yml         # Local orchestration
├── package.json               # Root scripts (optional)
│
├── frontend/                  # Angular 18 Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/          # Guards, interceptors, services
│   │   │   ├── shared/        # UI components, pipes, directives
│   │   │   ├── features/      # Modules (fir, cases, court, admin)
│   │   │   └── ...
│   └── Dockerfile
│
├── backend/                   # Node.js + Express Microservices
│   ├── api-gateway/           # Nginx config or Node Proxy
│   ├── auth-service/
│   ├── fir-case-service/
│   ├── evidence-service/
│   ├── payment-service/
│   └── shared-lib/            # Common utils, error handlers, DB connections
│
└── ai-service/                # Python FastAPI Microservice
    ├── app/
    │   ├── main.py
    │   ├── api/               # Endpoints
    │   ├── models/            # Llama/LangChain logic
    │   └── vision/            # YOLO OpenCV logic
    ├── requirements.txt
    └── Dockerfile
```

### 3. Component Details

**1. Nginx API Gateway:**
- Acts as the single entry point.
- Handles SSL termination.
- Routes `/api/v1/auth/*` to Auth Service.
- Routes `/api/v1/firs/*` to FIR Service.
- Rate limiting to protect against DDoS.

**2. Node.js Services (Backend):**
- **Framework:** Express.js.
- **Pattern:** Controller-Service-Repository pattern.
- **Inter-service Communication:** RabbitMQ for async events (e.g., "FIR Created" -> Notify IO). Sync calls via internal REST or gRPC.

**3. Python AI Service:**
- **Framework:** FastAPI (high performance, async).
- **Duties:** Run LangChain agents, process OCR with Tesseract, run YOLO object detection.
- **Integration:** Accessed by the Node services when AI analysis is needed.

**4. Data Layer:**
- **MySQL:** Relational data with strict schemas (ACID).
- **MongoDB:** Flexible schema for chat histories, large JSON logs, and AI bounding box outputs.
- **Redis:** Caching active user sessions and frequent dashboard stats (e.g., total pending cases).
