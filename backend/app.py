import os
import sys
import json
import sqlite3
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

# Add model directory to sys.path to import nlp_pipeline for joblib
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.abspath(os.path.join(BASE_DIR, '..', 'model'))
sys.path.append(MODEL_DIR)

try:
    from nlp_pipeline import TextPreprocessor
except ImportError:
    print("Warning: nlp_pipeline could not be imported.")

app = Flask(__name__)
CORS(app)

DB_PATH = os.path.join(BASE_DIR, 'database', 'history.db')

def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            message TEXT NOT NULL,
            prediction TEXT NOT NULL,
            confidence REAL NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# Load Model and Metrics
try:
    MODEL_PATH = os.path.join(MODEL_DIR, 'saved_models', 'best_model.pkl')
    METRICS_PATH = os.path.join(MODEL_DIR, 'saved_models', 'metrics.json')
    model = joblib.load(MODEL_PATH)
    with open(METRICS_PATH, 'r') as f:
        metrics = json.load(f)
    print("Model and metrics loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None
    metrics = []

@app.route('/predict', methods=['POST'])
def predict():
    if not model:
        return jsonify({'error': 'Model not loaded'}), 500
        
    data = request.json
    if not data or 'message' not in data:
        return jsonify({'error': 'No message provided'}), 400
        
    message = data['message']
    
    try:
        # Get prediction and probabilities
        prediction_num = model.predict([message])[0]
        probabilities = model.predict_proba([message])[0]
        
        prediction_label = 'spam' if prediction_num == 1 else 'ham'
        confidence = probabilities[prediction_num] * 100
        
        # Get preprocessing steps
        preprocessor = model.named_steps['preprocessor']
        steps = preprocessor.get_preprocessing_steps_log(message)
        
        # Save to database
        timestamp = datetime.now().isoformat()
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute(
            'INSERT INTO predictions (timestamp, message, prediction, confidence) VALUES (?, ?, ?, ?)',
            (timestamp, message, prediction_label, confidence)
        )
        conn.commit()
        conn.close()
        
        return jsonify({
            'prediction': prediction_label,
            'confidence': confidence,
            'probabilities': {
                'ham': probabilities[0] * 100,
                'spam': probabilities[1] * 100
            },
            'preprocessing_steps': steps
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/history', methods=['GET'])
def history():
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM predictions ORDER BY timestamp DESC LIMIT 100')
        rows = cursor.fetchall()
        conn.close()
        
        history_list = []
        for row in rows:
            history_list.append({
                'id': row[0],
                'timestamp': row[1],
                'message': row[2],
                'prediction': row[3],
                'confidence': row[4]
            })
            
        return jsonify({'history': history_list})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/metrics', methods=['GET'])
def get_metrics():
    if not metrics:
        return jsonify({'error': 'Metrics not available'}), 500
    return jsonify({'metrics': metrics})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
