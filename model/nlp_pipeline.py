import re
import string
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import PorterStemmer, WordNetLemmatizer
from sklearn.base import BaseEstimator, TransformerMixin

# Download NLTK resources
try:
    nltk.data.find('tokenizers/punkt')
    nltk.data.find('tokenizers/punkt_tab')
    nltk.data.find('corpora/stopwords')
    nltk.data.find('corpora/wordnet')
    nltk.data.find('corpora/omw-1.4')
except LookupError:
    nltk.download('punkt', quiet=True)
    nltk.download('punkt_tab', quiet=True)
    nltk.download('stopwords', quiet=True)
    nltk.download('wordnet', quiet=True)
    nltk.download('omw-1.4', quiet=True)

class TextPreprocessor(BaseEstimator, TransformerMixin):
    def __init__(self, use_stemming=False, use_lemmatization=True):
        self.use_stemming = use_stemming
        self.use_lemmatization = use_lemmatization
        self.stemmer = PorterStemmer()
        self.lemmatizer = WordNetLemmatizer()
        self.stop_words = set(stopwords.words('english'))

    def fit(self, X, y=None):
        return self

    def transform(self, X):
        return [self.preprocess(text) for text in X]

    def preprocess(self, text):
        if not isinstance(text, str):
            return ""
            
        # 1. Lowercasing
        text = text.lower()
        
        # 2. Removing URLs, special characters and numbers
        text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
        text = re.sub(r'\W', ' ', text)
        text = re.sub(r'\d+', ' ', text)
        
        # 3. Removing punctuation
        text = text.translate(str.maketrans('', '', string.punctuation))
        
        # 4. Tokenization
        tokens = word_tokenize(text)
        
        # 5. Stopword removal
        tokens = [word for word in tokens if word not in self.stop_words]
        
        # 6. Stemming / Lemmatization
        if self.use_lemmatization:
            tokens = [self.lemmatizer.lemmatize(word) for word in tokens]
        elif self.use_stemming:
            tokens = [self.stemmer.stem(word) for word in tokens]
            
        return ' '.join(tokens)

    def get_preprocessing_steps_log(self, text):
        """Returns a dict detailing how the text was processed step by step for the UI."""
        steps = {}
        steps['Original'] = text
        
        text = text.lower()
        steps['Lowercasing'] = text
        
        text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
        text = re.sub(r'\W', ' ', text)
        text = re.sub(r'\d+', ' ', text)
        text = text.translate(str.maketrans('', '', string.punctuation))
        steps['Cleaned (No Punctuation/Special Chars)'] = text
        
        tokens = word_tokenize(text)
        steps['Tokenization'] = str(tokens)
        
        tokens = [word for word in tokens if word not in self.stop_words]
        steps['Stopword Removal'] = str(tokens)
        
        if self.use_lemmatization:
            tokens = [self.lemmatizer.lemmatize(word) for word in tokens]
            steps['Lemmatization'] = str(tokens)
        elif self.use_stemming:
            tokens = [self.stemmer.stem(word) for word in tokens]
            steps['Stemming'] = str(tokens)
            
        steps['Final Processed Text'] = ' '.join(tokens)
        return steps
