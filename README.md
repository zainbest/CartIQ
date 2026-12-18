\&#x20;\\<div align="center">



\\<img src="cartiq-logo.png" width="120" alt="CartIQ Logo">



\# CartIQ



\### AI-POWERED E-COMMERCE INTELLIGENCE



\*\*Predict Purchase Intent. Understand Customers. Optimize Conversions.\*\*



\\<br>







\\





\[Explore Repository](https://github.com/zainbest/CartIQ) · \[Report an Issue](https://github.com/zainbest/CartIQ/issues)



\\</div>



\---



\## 🛍️ About CartIQ



CartIQ is an AI-powered e-commerce intelligence platform designed to predict customer purchase intention through machine learning and website session behavior analysis.



It transforms visitor activity into actionable insights, helping businesses better understand customer behavior and make data-driven decisions to improve conversion rates.



\## ✨ Key Features



| Feature                   | Description                                      |

| :------------------------ | :----------------------------------------------- |

| 🧠 AI Purchase Prediction | Predict whether a visitor is likely to purchase. |

| 📊 Analytics Dashboard    | Explore visitor behavior and shopping patterns.  |

| 🎯 Probability Analysis   | View purchase and non-purchase probabilities.    |

| ⚡ Real-Time API           | Generate predictions through a REST API.         |

| 📈 Model Performance      | Access machine learning performance information. |

| 🎨 Modern Interface       | Interactive dashboard built with Next.js.        |



\## 🖥️ Technology Stack



\\<div align="center">



| Layer            | Technologies                         |

| :--------------- | :----------------------------------- |

| Frontend         | Next.js · React · TypeScript         |

| Backend          | Python · FastAPI                     |

| Machine Learning | Scikit-learn                         |

| Data Processing  | Pandas · NumPy                       |

| Model            | Gradient Boosting Classifier         |

| Dataset          | Online Shoppers Purchasing Intention |



\\</div>



\## \&#x20;Architecture



```text

&#x20;      CUSTOMER SESSION DATA

&#x20;                │

&#x20;                ▼

&#x20;       DATA PREPROCESSING

&#x20;                │

&#x20;                ▼

&#x20;      MACHINE LEARNING MODEL

&#x20;                │

&#x20;                ▼

&#x20;       PURCHASE PREDICTION

&#x20;                │

&#x20;         ┌──────┴──────┐

&#x20;         ▼             ▼

&#x20;      PURCHASE     NO PURCHASE

&#x20;         │             │

&#x20;         └──────┬──────┘

&#x20;                ▼

&#x20;         FASTAPI BACKEND

&#x20;                │

&#x20;                ▼

&#x20;         CARTIQ DASHBOARD

&#x20;                │

&#x20;                ▼

&#x20;        BUSINESS INSIGHTS

```



\## \&#x20;Getting Started



\### 1. Clone the project



```bash

git clone https://github.com/zainbest/CartIQ.git

cd CartIQ

```



\### 2. Backend setup



```bash

python -m venv .venv

```



Activate the environment on Windows:



```powershell

.venv\\Scripts\\Activate.ps1

```



Install dependencies:



```bash

pip install -r backend/requirements.txt

```



Start the backend:



```bash

python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

```



API documentation: \[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)



\### 3. Frontend setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the application:



\[\*\*http://localhost:3000\*\*](http://localhost:3000)



\## \&#x20; API Endpoints



| Method | Endpoint           | Description           |

| :----: | :----------------- | :-------------------- |

|   GET  | `/api/health`      | System health         |

|   GET  | `/api/overview`    | Dashboard overview    |

|   GET  | `/api/analytics`   | Analytics information |

|   GET  | `/api/performance` | Model performance     |

|   GET  | `/api/metadata`    | Input metadata        |

|  POST  | `/api/predict`     | Purchase prediction   |



\## \&#x20;Machine Learning



CartIQ uses the Online Shoppers Purchasing Intention dataset.



The prediction pipeline processes visitor session features and generates:



\- Purchase prediction

\- Non-purchase prediction

\- Purchase probability

\- Non-purchase probability



The trained Gradient Boosting model and scaler are included in the repository.



Model comparison results are available in `model\_comparison.csv`.



\## \&#x20;Future Development



\- Real-time e-commerce integration

\- Shopping cart abandonment prediction

\- Personalized product recommendations

\- Intelligent discount and promotion strategies

\- Checkout optimization

\- Conversion and revenue analytics



\## 👨‍💻 Developer



\\<div align="center">



\*\*HAYDER ABAS\*\*



AI \& Machine Learning Project Developer







\\</div>



\---



\\<div align="center">



\*\*CARTIQ — TURNING SHOPPING DATA INTO SMARTER DECISIONS.\*\*



\\</div>



