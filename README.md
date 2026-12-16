# RouteLedger — Cloud Operations & FinOps Portal

Containerized React web application designed for Cloud Operations teams to standardize application packaging, GitHub source control, Docker Hub image distribution, and AWS Cost Anomaly Detection review.

## Quick Start (EC2 / Docker)

```bash
# 1. Build Docker Image
docker build -t <your-dockerhub-username>/routeledger-ops-portal:v1 .

# 2. Run Container Locally on Port 3000
docker run -d -p 3000:3000 --name routeledger-app <your-dockerhub-username>/routeledger-ops-portal:v1

# 3. Push to Docker Hub
docker login
docker push <your-dockerhub-username>/routeledger-ops-portal:v1
```
"# HelpDesk_Grid" 
