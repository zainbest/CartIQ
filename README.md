\# CartIQ — AI-Powered E-Commerce Intelligence



\*\*Predict purchase intention. Understand customer behavior. Improve conversions.\*\*



CartIQ is an AI-powered e-commerce analytics platform that predicts whether a website visitor is likely to make a purchase. It combines machine learning, session behavior analysis, and an interactive dashboard to help businesses understand customer purchase intent.



\## Features



\- \*\*Purchase Prediction:\*\* Predict purchase or non-purchase outcomes from visitor session data.

\- \*\*Purchase Probability:\*\* View purchase and non-purchase probability percentages.

\- \*\*Analytics Dashboard:\*\* Explore e-commerce session and customer behavior insights.

\- \*\*Model Performance:\*\* Access model performance information.

\- \*\*Interactive Interface:\*\* Modern dashboard built with Next.js.

\- \*\*REST API:\*\* FastAPI backend for predictions and analytics.



\## Technology Stack



| Component | Technology |

|---|---|

| Frontend | Next.js, React, TypeScript |

| Backend | Python, FastAPI |

| Machine Learning | Scikit-learn |

| Data Processing | Pandas, NumPy |

| Model | Gradient Boosting Classifier |

| Dataset | Online Shoppers Purchasing Intention |



\## Project Structure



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

├── model\_comparison.csv

├── online\_shoppers\_cleaned.csv

├── online\_shoppers\_model.pkl

├── online\_shoppers\_scaler.pkl

├── requirements.txt

└── app.py

```



\## Getting Started



\### 1. Clone the repository



```bash

git clone https://github.com/zainbest/CartIQ.git

cd CartIQ

```



\### 2. Set up the Python environment



```bash

python -m venv .venv

```



Activate it on Windows:



```powershell

.venv\\Scripts\\Activate.ps1

```



Install dependencies:



```bash

pip install -r backend/requirements.txt

```



\### 3. Start the backend



From the project root:



```bash

python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

```



API documentation:



http://127.0.0.1:8000/docs



\### 4. Start the frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open:



http://localhost:3000



\## API Endpoints



| Method | Endpoint | Purpose |

|---|---|---|

| GET | `/api/health` | Backend and model health |

| GET | `/api/overview` | Dashboard overview |

| GET | `/api/analytics` | Analytics data |

| GET | `/api/performance` | Model performance |

| GET | `/api/metadata` | Prediction input metadata |

| POST | `/api/predict` | Purchase intention prediction |



\## Machine Learning



CartIQ uses the Online Shoppers Purchasing Intention dataset to develop a machine learning model.



The prediction pipeline processes visitor behavior features, transforms input data into the model's expected feature format, and returns a purchase prediction with probability estimates.



Model evaluation results are included in `model\_comparison.csv`.



\## Project Vision



CartIQ aims to help e-commerce businesses make smarter, data-driven decisions by identifying purchase intent, understanding visitor behavior, and supporting strategies that improve customer experience and conversion rates.



Future development includes real-time store integration, cart abandonment analysis, personalized recommendations, and conversion optimization.



\## Author



\*\*Hayder Abas\*\*



GitHub: \[@zainbest](https://github.com/zainbest)



\## License



A license has not yet been selected for this project.

