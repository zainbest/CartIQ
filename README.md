<div align="center">

<img src="cartiq-logo.png" width="110" alt="CartIQ logo">

# CartIQ

### INTELLIGENCE THAT CONVERTS.

**Understand customer behavior. Predict purchase intent. Make smarter e-commerce decisions.**

[EXPLORE CARTIQ](https://github.com/zainbest/CartIQ) · [REPORT AN ISSUE](https://github.com/zainbest/CartIQ/issues)

</div>

\---

## Every click tells a story.

Online stores generate valuable customer behavior data every day. CartIQ uses machine learning to analyze shopping-session activity and estimate whether a visitor is likely to make a purchase.

It brings purchase predictions, probability analysis, and customer behavior insights into one dashboard.

## What CartIQ does

|FEATURE|DESCRIPTION|
|-|-|
|Purchase prediction|Estimates whether a shopping session will result in a purchase.|
|Probability analysis|Displays purchase and non-purchase probabilities.|
|Customer analytics|Explores visitor activity and shopping behavior.|
|Prediction API|Provides predictions through a FastAPI backend.|
|Model insights|Presents model performance and comparison information.|
|Interactive dashboard|Provides a modern interface built with Next.js.|

## How it works

```text
Customer session
      ↓
Data processing
      ↓
Machine learning model
      ↓
Purchase prediction
      ↓
CartIQ dashboard
```

## Technology

|AREA|TECHNOLOGY|
|-|-|
|Frontend|Next.js · React · TypeScript|
|Backend|Python · FastAPI|
|Machine learning|Scikit-learn|
|Data processing|Pandas · NumPy|
|Model|Gradient Boosting Classifier|
|Dataset|Online Shoppers Purchasing Intention|

## Run locally

**Requirements:** Python, Node.js, and npm.

### 1\. Clone the repository

```bash
git clone https://github.com/zainbest/CartIQ.git
cd CartIQ
```

### 2\. Install backend dependencies

```powershell
python -m venv .venv
.venv\\\\Scripts\\\\Activate.ps1
pip install -r backend/requirements.txt
```

### 3\. Start the API

```powershell
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

API documentation: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### 4\. Start the frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API endpoints

|METHOD|ENDPOINT|PURPOSE|
|:-:|-|-|
|GET|`/api/health`|Check API and model health|
|GET|`/api/overview`|Retrieve dashboard overview|
|GET|`/api/analytics`|Retrieve customer analytics|
|GET|`/api/performance`|Retrieve model performance|
|GET|`/api/metadata`|Retrieve prediction input metadata|
|POST|`/api/predict`|Generate a purchase prediction|

## Project structure

```text
CartIQ/
├── backend/
│   ├── data/
│   ├── models/
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
├── model\\\_comparison.csv
├── online\\\_shoppers\\\_cleaned.csv
├── online\\\_shoppers\\\_model.pkl
├── online\\\_shoppers\\\_scaler.pkl
├── requirements.txt
└── app.py
```

## Roadmap

* \[ ] Machine learning prediction pipeline
* \[ ] FastAPI model integration
* \[ ] Interactive Next.js dashboard
* \[ ] Purchase probability analysis
* \[ ] Live e-commerce platform integration
* \[ ] Cart abandonment intelligence
* \[ ] Personalized product recommendations
* \[ ] Conversion optimization and business impact measurement

\---

<div align="center">

**BUILT BY HAYDER ABAS**

[GitHub](https://github.com/zainbest)

*SEE THE INTENT. UNDERSTAND THE CUSTOMER. IMPROVE THE CONVERSION.*

</div>



