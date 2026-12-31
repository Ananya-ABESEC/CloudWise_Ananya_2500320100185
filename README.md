# CloudWise – Cloud Cost & Elasticity Estimator

**Cloud Hackathon 2026 | Problem 2**

CloudWise is a cloud cost estimation and elasticity simulation application. It helps users compare cloud service models, estimate monthly infrastructure costs, and understand how auto-scaling affects resource utilisation, cost, and SLA performance.

## Student Details

- **Name:** Ananya
- **Roll Number:** 2500320100185
- **Section:** CSE 11
- **Problem:** Problem 2

## Live Application

- **Deployed Application:** https://cloud-wise-ananya-2500320100185.vercel.app
- **Health API:** https://cloud-wise-ananya-2500320100185.vercel.app/health
- **GitHub Repository:** https://github.com/Ananya-ABESEC/cloudwise_2500320100185

## Features

1. **Workload Configuration:** Enter users, hourly traffic, storage, data transfer, and infrastructure requirements.
2. **Cloud Model Recommendation:** Get service and deployment model recommendations based on workload requirements.
3. **Cost Comparison:** Compare monthly costs across on-demand IaaS, reserved IaaS, PaaS, SaaS, and on-premises infrastructure.
4. **Elasticity Simulator:** Simulate hourly instance requirements, fixed peak provisioning, overprovisioning waste, savings, and SLA breach hours.
5. **Scenario Management:** Save workload scenarios and access them through shareable URLs.
6. **Scenario Comparison:** Compare two saved scenarios side by side.
7. **REST API:** Estimate cloud costs using the `/api/estimate` endpoint.
8. **Health Check:** Verify deployment using the `/health` endpoint.

## Technology Stack

- **Frontend:** Next.js, React
- **Backend:** Next.js API Routes
- **Database:** Neon PostgreSQL
- **Deployment:** Vercel
- **Version Control:** Git and GitHub

## Architecture

The application follows a serverless architecture:

- Users interact with the Next.js frontend.
- API routes process estimation and scenario requests.
- Neon PostgreSQL stores saved scenarios.
- Vercel hosts the application and serverless API routes.

## API Endpoints

### Health Check

`GET /health`

Returns deployment information:

- `roll_no`
- `problem`
- `commit`

### Cloud Cost Estimation

`POST /api/estimate`

Accepts workload inputs and returns the estimated cost breakdown and related simulation results.

### Saved Scenarios

Scenario data is stored in Neon PostgreSQL and accessed through shareable scenario URLs.

## Local Setup

### Prerequisites

- Node.js
- npm
- Git
- Neon PostgreSQL database

### Installation

```bash
git clone https://github.com/Ananya-ABESEC/cloudwise_2500320100185.git
cd cloudwise_2500320100185
npm install
```

Create a `.env.local` file and configure your Neon database connection:

```env
DATABASE_URL=your_neon_postgresql_connection_string
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment

The application is deployed using Vercel and connected to the GitHub repository. The Neon PostgreSQL database is used for persistent scenario storage.

## Conclusion

CloudWise demonstrates cloud cost estimation, cloud service model comparison, workload-based recommendations, and elasticity simulation through a serverless web application.

**Developed for Cloud Hackathon 2026 – Problem 2.**
