import os
import urllib.request
import zipfile
import pandas as pd

def download_and_extract(url, extract_to):
    print(f"Downloading dataset from {url}...")
    zip_path = os.path.join(extract_to, "dataset.zip")
    urllib.request.urlretrieve(url, zip_path)
    
    print("Extracting dataset...")
    with zipfile.ZipFile(zip_path, 'r') as zip_ref:
        zip_ref.extractall(extract_to)
        
    os.remove(zip_path)
    print("Dataset downloaded and extracted.")

def create_clean_csv(extract_to):
    # The UCI SMS Spam Collection file is tab-separated, 
    # columns are "label" and "message"
    file_path = os.path.join(extract_to, "SMSSpamCollection")
    if not os.path.exists(file_path):
        print(f"Error: Could not find {file_path}")
        return
        
    print("Cleaning data and saving as CSV...")
    df = pd.read_csv(file_path, sep='\t', names=['label', 'message'])
    
    csv_path = os.path.join(extract_to, "spam_dataset.csv")
    df.to_csv(csv_path, index=False)
    print(f"Clean CSV saved at {csv_path}")
    print(df.head())
    print("\nDataset Info:")
    print(df['label'].value_counts())

if __name__ == "__main__":
    DATA_URL = "https://archive.ics.uci.edu/ml/machine-learning-databases/00228/smsspamcollection.zip"
    DATA_DIR = os.path.dirname(os.path.abspath(__file__))
    
    download_and_extract(DATA_URL, DATA_DIR)
    create_clean_csv(DATA_DIR)
