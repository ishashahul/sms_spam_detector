# 🛡️ SMS Spam Detection System

[![Python](https://img.shields.io/badge/Python-3.8+-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18.0+-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![Flask](https://img.shields.io/badge/Flask-2.0+-000000?style=flat-square&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0+-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A full-stack SMS Spam Detection System powered by Machine Learning (Scikit-learn) and Natural Language Processing (NLP). Features a modern React dashboard, real-time message classification, detailed NLP pipeline visualization, and historical prediction tracking.

## ✨ Key Features

-   **🚀 Real-time Prediction**: Instantly classify messages as "Spam" or "Ham" with debounced input processing.
-   **🔍 NLP Pipeline Insights**: Visualize the transformation process: Tokenization ➔ Lemmatization ➔ TF-IDF Vectorization.
-   **📊 Model Comparison**: Automatically trains and evaluates multiple algorithms (Naive Bayes, Logistic Regression, Random Forest, SVM) to ensure peak accuracy.
-   **📜 History Tracking**: Integrated SQLite database to log prediction history with easy CSV export.
-   **🎨 Premium UI**: Modern glassmorphism design, responsive layout, and interactive charts using Recharts.

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js (Vite), Tailwind CSS, Lucide React, Recharts |
| **Backend** | Python, Flask, SQLite, Joblib |
| **Machine Learning** | Scikit-learn, Pandas, NLTK, NumPy |
| **Dataset** | UCI SMS Spam Collection Dataset |

## 📂 Project Structure

```text
sms_spam_detection/
├── backend/            # Flask REST API & Database
├── dataset/            # Data processing scripts
├── frontend/           # React application (Vite)
├── model/              # ML Pipeline & training scripts
└── README.md           # Documentation
```

## 🚀 Getting Started

### 1. Model Training
```bash
cd model
python -m venv venv
# Windows
venv\Scripts\Activate.ps1
# Unix/macOS
source venv/bin/activate

pip install -r ../backend/requirements.txt
python train.py
```

### 2. Backend API
```bash
cd backend
python app.py
```

### 3. Frontend UI
```bash
cd frontend
npm install
npm run dev
```

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ for professional spam detection.
