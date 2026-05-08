import os
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
from sklearn.pipeline import Pipeline
import json
import time

# Import custom preprocessor
from nlp_pipeline import TextPreprocessor

def load_data(filepath):
    print(f"Loading data from {filepath}...")
    df = pd.read_csv(filepath)
    # Convert labels: 'spam' -> 1, 'ham' -> 0
    df['label_num'] = df['label'].map({'spam': 1, 'ham': 0})
    return df['message'], df['label_num']

def evaluate_model(name, model, X_test, y_test):
    start_time = time.time()
    y_pred = model.predict(X_test)
    inference_time = time.time() - start_time
    
    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    metrics = {
        'model_name': name,
        'accuracy': accuracy,
        'precision': precision,
        'recall': recall,
        'f1_score': f1,
        'confusion_matrix': cm,
        'inference_time_sec': inference_time
    }
    
    print(f"--- {name} ---")
    print(f"Accuracy: {accuracy:.4f} | F1 Score: {f1:.4f}")
    return metrics

def train_and_select_best(X_train, X_test, y_train, y_test):
    print("Initializing models...")
    models = {
        'Naive Bayes': MultinomialNB(),
        'Logistic Regression': LogisticRegression(max_iter=1000),
        'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
        'SVM': SVC(probability=True, random_state=42)
    }
    
    results = []
    best_model = None
    best_f1 = -1
    best_name = ""
    
    for name, clf in models.items():
        print(f"Training {name}...")
        
        # Build pipeline: Preprocessor -> TF-IDF -> Classifier
        pipeline = Pipeline([
            ('preprocessor', TextPreprocessor()),
            ('tfidf', TfidfVectorizer(ngram_range=(1, 2))),
            ('classifier', clf)
        ])
        
        pipeline.fit(X_train, y_train)
        metrics = evaluate_model(name, pipeline, X_test, y_test)
        results.append(metrics)
        
        if metrics['f1_score'] > best_f1:
            best_f1 = metrics['f1_score']
            best_model = pipeline
            best_name = name

    print(f"\nBest Model Selected: {best_name} with F1 Score: {best_f1:.4f}")
    
    return best_model, best_name, results

if __name__ == "__main__":
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    DATA_PATH = os.path.join(BASE_DIR, '..', 'dataset', 'spam_dataset.csv')
    SAVE_DIR = os.path.join(BASE_DIR, 'saved_models')
    
    os.makedirs(SAVE_DIR, exist_ok=True)
    
    X, y = load_data(DATA_PATH)
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    best_model, best_name, results = train_and_select_best(X_train, X_test, y_train, y_test)
    
    # Save best model
    model_path = os.path.join(SAVE_DIR, 'best_model.pkl')
    print(f"Saving best model ({best_name}) to {model_path}...")
    joblib.dump(best_model, model_path)
    
    # Save metrics
    metrics_path = os.path.join(SAVE_DIR, 'metrics.json')
    with open(metrics_path, 'w') as f:
        json.dump(results, f, indent=4)
    print(f"Saved evaluation metrics to {metrics_path}")
