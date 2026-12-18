\&#x20;\\<div align="center">



\\<img src="cartiq-logo.png" width="110" alt="CartIQ">



\# CartIQ



\### INTELLIGENCE THAT CONVERTS.



\*\*Understand customer behavior. Predict purchase intent. Make smarter e-commerce decisions.\*\*







\\





\[EXPLORE CARTIQ](https://github.com/zainbest/CartIQ) · \[REPORT AN ISSUE](https://github.com/zainbest/CartIQ/issues)



\\</div>



\---



\## 01 / THE VISION



\### Every click tells a story. CartIQ helps businesses understand it.



Online stores generate valuable customer behavior data every day. But understanding which visitors are ready to purchase — and which sessions may not convert — is a major challenge.



\*\*CartIQ turns visitor behavior into purchase intelligence.\*\*



Using machine learning, it analyzes shopping-session characteristics and estimates the likelihood of a purchase, helping businesses move toward smarter, data-driven decisions.



\## 02 / WHAT CARTIQ DOES



| INTELLIGENCE             | CAPABILITY                                                            |

| ------------------------ | --------------------------------------------------------------------- |

| 🧠 Purchase Prediction   | Predict whether a shopping session is likely to result in a purchase. |

| 🎯 Probability Analysis  | Estimate purchase and non-purchase probabilities.                     |

| 📊 Customer Analytics    | Explore visitor activity and shopping behavior.                       |

| ⚡ Prediction API         | Serve predictions through a FastAPI backend.                          |

| 📈 Model Insights        | Access model performance and comparison results.                      |

| 💻 Interactive Dashboard | Explore results through a modern Next.js interface.                   |



\## 03 / THE TECHNOLOGY



| SYSTEM               | TECHNOLOGY                           |

| -------------------- | ------------------------------------ |

| User Interface       | Next.js · React · TypeScript         |

| Backend Services     | Python · FastAPI                     |

| Machine Learning     | Scikit-learn                         |

| Data Processing      | Pandas · NumPy                       |

| Prediction Algorithm | Gradient Boosting Classifier         |

| Training Dataset     | Online Shoppers Purchasing Intention |



\## 04 / HOW IT WORKS



```text

┌──────────────────────────────┐

│      CUSTOMER SESSION        │

│    Browsing \& Behavior Data  │

└──────────────┬───────────────┘

&#x20;              ▼

┌──────────────────────────────┐

│       DATA PROCESSING         │

│   Feature Transformation     │

└──────────────┬───────────────┘

&#x20;              ▼

┌──────────────────────────────┐

│      ML PREDICTION ENGINE     │

│   Gradient Boosting Model    │

└──────────────┬───────────────┘

&#x20;              ▼

┌──────────────────────────────┐

│     PURCHASE INTELLIGENCE    │

│ Prediction + Probabilities  │

└──────────────┬───────────────┘

&#x20;              ▼

┌──────────────────────────────┐

│       CARTIQ DASHBOARD       │

│     Analytics \& Insights     │

└──────────────────────────────┘

```



\## 05 / GETTING STARTED



\*\*Requirements:\*\* Python, Node.js and npm.



\*\*Clone the repository\*\*



```bash

git clone https://github.com/zainbest/CartIQ.git

cd CartIQ

```



\*\*Set up the backend\*\*



```powershell

python -m venv .venv

.venv\\Scripts\\Activate.ps1

pip install -r backend/requirements.txt

```



\*\*Run the API\*\*



```powershell

python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

```



API documentation: \[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)



\*\*Run the frontend in a second terminal\*\*



```powershell

cd frontend

npm install

npm run dev

```



Open \[http://localhost:3000](http://localhost:3000)



\## 06 / API REFERENCE



| METHOD | ENDPOINT           | DESCRIPTION         |

| :----: | ------------------ | ------------------- |

|  `GET` | `/api/health`      | System health       |

|  `GET` | `/api/overview`    | Dashboard overview  |

|  `GET` | `/api/analytics`   | Customer analytics  |

|  `GET` | `/api/performance` | Model performance   |

|  `GET` | `/api/metadata`    | Input metadata      |

| `POST` | `/api/predict`     | Purchase prediction |



\## 07 / DEVELOPMENT ROADMAP



\- \[ ] Machine learning prediction pipeline

\- \[ ] Model integration with FastAPI

\- \[ ] Interactive Next.js dashboard

\- \[ ] Purchase probability analysis

\- \[ ] GitHub repository

\- \[ ] Live e-commerce platform integration

\- \[ ] Cart abandonment intelligence

\- \[ ] Personalized product recommendations

\- \[ ] Intelligent conversion optimization

\- \[ ] Business impact measurement



\## 08 / PROJECT STRUCTURE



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



\---



\\<div align="center">



\### BUILT BY HAYDER ABAS



\[GitHub](https://github.com/zainbest)



\*\*CARTIQ\*\*



\*SEE THE INTENT. UNDERSTAND THE CUSTOMER. IMPROVE THE CONVERSION.\*



\\</div>



