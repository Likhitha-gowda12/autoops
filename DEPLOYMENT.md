# Deployment Guide

## Local Docker Deployment

See QUICKSTART.md for local Docker setup.

## Production Deployment

### Prerequisites
- Docker & Docker Compose
- Cloud account (AWS/GCP/Azure)
- Domain name
- SSL certificate (Let's Encrypt)

### AWS Deployment

#### Option 1: ECS (Recommended)

1. **Create ECR repositories**
```bash
aws ecr create-repository --repository-name autoops-ai-backend
aws ecr create-repository --repository-name autoops-ai-frontend
```

2. **Build and push images**
```bash
docker build -f Dockerfile.backend -t autoops-ai-backend:latest .
docker tag autoops-ai-backend:latest <account>.dkr.ecr.<region>.amazonaws.com/autoops-ai-backend:latest
docker push <account>.dkr.ecr.<region>.amazonaws.com/autoops-ai-backend:latest
```

3. **Create RDS PostgreSQL**
```bash
aws rds create-db-instance \
  --db-instance-identifier autoops-ai-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username autoops \
  --master-user-password <strong-password>
```

4. **Create ElastiCache Redis**
```bash
aws elasticache create-cache-cluster \
  --cache-cluster-id autoops-ai-cache \
  --engine redis \
  --cache-node-type cache.t3.micro
```

5. **Create ECS cluster and task definitions**
```bash
aws ecs create-cluster --cluster-name autoops-ai
# See ecs-task-definition.json template
```

6. **Update environment variables**
```bash
# Point to RDS and ElastiCache endpoints
DATABASE_URL=postgresql://autoops:password@autoops-ai-db.xxxxx.rds.amazonaws.com:5432/autoops
REDIS_URL=redis://autoops-ai-cache.xxxxx.ng.0001.xxx.cache.amazonaws.com:6379
```

#### Option 2: EC2

1. **Launch EC2 instance**
```bash
# t3.medium or larger
# Ubuntu 22.04 LTS
# Allow ports 80, 443 in security group
```

2. **SSH and setup**
```bash
ssh -i key.pem ubuntu@<public-ip>

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Clone repo
git clone <repo>
cd autoops-ai

# Create RDS and ElastiCache as above
# Update .env
cp .env.example .env
nano .env  # Edit with production values

# Start
docker compose -f docker-compose.yml up -d
```

### Google Cloud Deployment

#### Cloud Run (Easiest)

1. **Build images**
```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/autoops-backend
gcloud builds submit --tag gcr.io/PROJECT_ID/autoops-frontend
```

2. **Deploy backend**
```bash
gcloud run deploy autoops-backend \
  --image gcr.io/PROJECT_ID/autoops-backend \
  --platform managed \
  --memory 2Gi \
  --cpu 2 \
  --set-env-vars DATABASE_URL=postgresql://...,REDIS_URL=redis://...
```

3. **Deploy frontend**
```bash
gcloud run deploy autoops-frontend \
  --image gcr.io/PROJECT_ID/autoops-frontend \
  --platform managed \
  --memory 1Gi \
  --set-env-vars NEXT_PUBLIC_API_URL=https://autoops-backend-xxxxx.run.app
```

### Azure Deployment

#### Container Instances

1. **Create resource group**
```bash
az group create --name autoops-rg --location eastus
```

2. **Create ACR**
```bash
az acr create --resource-group autoops-rg --name autoopsai --sku Basic
```

3. **Build and push**
```bash
az acr build --registry autoopsai --image autoops-backend:latest .
```

4. **Deploy containers**
```bash
az container create \
  --resource-group autoops-rg \
  --name autoops-api \
  --image autoopsai.azurecr.io/autoops-backend:latest \
  --ports 8000 \
  --cpu 2 \
  --memory 2 \
  --environment-variables DATABASE_URL=... REDIS_URL=...
```

## Database Migrations (Production)

```bash
# Run migrations before deploying new versions
docker exec autoops-backend alembic upgrade head
```

## SSL/HTTPS

### Using Let's Encrypt

```bash
# In nginx.conf
listen 443 ssl;
ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
```

### Using AWS Certificate Manager
```bash
# Create certificate in ACM
# Reference in ALB/CloudFront
```

## Monitoring

### CloudWatch (AWS)
```bash
aws logs create-log-group --log-group-name /autoops/backend
aws logs create-log-group --log-group-name /autoops/frontend
```

### Prometheus
Add to docker-compose.yml:
```yaml
prometheus:
  image: prom/prometheus
  volumes:
    - ./prometheus.yml:/etc/prometheus/prometheus.yml
  ports:
    - "9090:9090"
```

## Backup Strategy

### PostgreSQL Backups
```bash
# Automated backups with AWS RDS (default 7 days)
# Or manual
pg_dump -h <host> -U autoops -d autoops > backup.sql

# Restore
psql -h <host> -U autoops -d autoops < backup.sql
```

### Redis Persistence
```bash
# In docker-compose.yml
redis:
  command: redis-server --appendonly yes
  volumes:
    - redis_data:/data
```

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Enable HTTPS/SSL
- [ ] Set ENVIRONMENT=production
- [ ] Use strong database passwords
- [ ] Enable database encryption
- [ ] Setup VPC and security groups
- [ ] Enable CloudTrail logging
- [ ] Setup IAM roles appropriately
- [ ] Use secrets manager for API keys
- [ ] Enable CORS carefully
- [ ] Setup WAF rules
- [ ] Regular security audits

## Scaling

### Horizontal Scaling
```yaml
# docker-compose.yml - multiple backend replicas
services:
  backend-1:
    ...
  backend-2:
    ...
  backend-3:
    ...
```

### Auto-scaling (Kubernetes)
```yaml
# k8s/hpa.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: autoops-backend-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: autoops-backend
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

## Maintenance

### Regular Tasks
- [ ] Monitor logs for errors
- [ ] Review security logs
- [ ] Update dependencies monthly
- [ ] Test disaster recovery
- [ ] Review costs
- [ ] Backup verification

### Zero-downtime Deployments
```bash
# Use rolling updates
docker compose down
docker compose pull
docker compose up -d
```

See README.md for additional info.
