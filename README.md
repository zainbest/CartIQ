&#x20;<div align="center">



<img src="cartiq-logo.png" width="150" alt="CartIQ Logo">



\# CARTIQ



\### INTELLIGENCE THAT CONVERTS.



\*\*An AI-powered platform for understanding customer purchase intent and improving e-commerce performance.\*\*



<br>



!\[Python](https://img.shields.io/badge/Python-3776AB?style=flat-square\&logo=python\&logoColor=white)

!\[Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square\&logo=next.js\&logoColor=white)

!\[FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square\&logo=fastapi\&logoColor=white)

!\[Machine Learning](https://img.shields.io/badge/Machine\_Learning-00A878?style=flat-square)

!\[Status](https://img.shields.io/badge/Status-Active\_Development-16A34A?style=flat-square)



\[\*\*VIEW SOURCE CODE →\*\*](https://github.com/zainbest/CartIQ)



</div>



\---



\## THE PROBLEM



Every visitor represents a potential customer. But not every visitor makes a purchase.



E-commerce businesses collect enormous amounts of browsing data, yet understanding which visitors are likely to buy remains a challenge.



\## THE CARTIQ SOLUTION



CartIQ transforms shopping-session data into purchase-intention predictions and actionable business insights.



It uses machine learning to analyze customer behavior, estimate purchase probability, and help businesses make smarter decisions.



\## PLATFORM CAPABILITIES



<table>

<tr>

<td width="50%">



\### 🧠 Purchase Intelligence



Predict whether a visitor is likely to purchase using machine learning.



</td>

<td width="50%">



\### 📊 Business Analytics



Explore shopping behavior and session-level analytics.



</td>

</tr>

<tr>

<td width="50%">



\### 🎯 Probability Insights



Understand purchase and non-purchase probability for each prediction.



</td>

<td width="50%">



\### ⚡ Prediction API



Connect prediction capabilities through a FastAPI backend.



</td>

</tr>

<tr>

<td width="50%">



\### 📈 Model Evaluation



Access model performance and comparison information.



</td>

<td width="50%">



\### 💻 Modern Dashboard



Interact with an analytics interface built with Next.js and TypeScript.



</td>

</tr>

</table>



\## HOW CARTIQ WORKS



<div align="center">



\*\*01 — CUSTOMER BEHAVIOR\*\*



<br>↓<br>



\*\*02 — DATA PROCESSING\*\*



<br>↓<br>



\*\*03 — MACHINE LEARNING\*\*



<br>↓<br>



\*\*04 — PURCHASE INTELLIGENCE\*\*



<br>↓<br>



\*\*05 — BUSINESS INSIGHTS\*\*



</div>



\## TECHNOLOGY



| Category | Stack |

|---|---|

| Frontend | Next.js · React · TypeScript |

| Backend | Python · FastAPI |

| Machine Learning | Scikit-learn |

| Data Processing | Pandas · NumPy |

| ML Algorithm | Gradient Boosting Classifier |

| Dataset | Online Shoppers Purchasing Intention |



\## PROJECT STRUCTURE



```text

CartIQ/

│

├── backend/

│   ├── data/

│   ├── models/

│   ├── main.py

│   └── requirements.txt

│

├── frontend/

│   ├── public/

│   ├── src/

│   └── package.json

│

├── model\_comparison.csv

├── online\_shoppers\_cleaned.csv

├── online\_shoppers\_model.pkl

├── online\_shoppers\_scaler.pkl

├── requirements.txt

└── app.py

```



\## GET STARTED



\*\*1. Clone CartIQ\*\*



```bash

git clone https://github.com/zainbest/CartIQ.git

cd CartIQ

```



\*\*2. Install backend dependencies\*\*



```powershell

python -m venv .venv

.venv\\Scripts\\Activate.ps1

pip install -r backend/requirements.txt

```



\*\*3. Launch the backend\*\*



```powershell

python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

```



API documentation: http://127.0.0.1:8000/docs



\*\*4. Launch the frontend\*\*



Open another terminal:



```powershell

cd frontend

npm install

npm run dev

```



Open http://localhost:3000



\## API REFERENCE



| Method | Endpoint | Function |

|---|---|---|

| GET | `/api/health` | System health |

| GET | `/api/overview` | Dashboard overview |

| GET | `/api/analytics` | Analytics |

| GET | `/api/performance` | Model performance |

| GET | `/api/metadata` | Input metadata |

| POST | `/api/predict` | Purchase prediction |



\## ROADMAP



\- \[x] Machine learning prediction pipeline

\- \[x] FastAPI backend

\- \[x] Interactive Next.js dashboard

\- \[x] Purchase probability output

\- \[x] GitHub project setup

\- \[ ] Live e-commerce integration

\- \[ ] Shopping cart abandonment intelligence

\- \[ ] Personalized product recommendations

\- \[ ] Conversion optimization engine

\- \[ ] Business impact measurement



\## BUILT BY



<div align="center">



\*\*HAYDER ABAS\*\*



AI \& Machine Learning Developer



\[GitHub Profile](https://github.com/zainbest)



<br>



\---



\### CARTIQ



\*\*SEE THE INTENT. UNDERSTAND THE CUSTOMER. IMPROVE THE CONVERSION.\*\*



</div>

