import pandas as pd
import os
import joblib

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# Load dataset
df = pd.read_csv("dataset/customer_journeys.csv")

print("Dataset Loaded Successfully!")
print("Dataset Shape:", df.shape)

# Define input features
features = [
    "Product_Views",
    "Cart_Added",
    "Checkout_Started",
    "Payment_Status",
    "Delivery_Concern",
    "Customer_Feedback"
]

# Target column
target = "Purchase_Completed"

# Prepare X and y
X = df[features].copy()
y = df[target].copy()

# Convert target into binary values
y = y.map({
    "Yes": 1,
    "No": 0
})

if y.isnull().any():
    raise ValueError("Unexpected values in Purchase_Completed column")

# Identify numerical and categorical columns
numerical_features = ["Product_Views"]

categorical_features = [
    "Cart_Added",
    "Checkout_Started",
    "Payment_Status",
    "Delivery_Concern",
    "Customer_Feedback"
]

# Preprocessing
preprocessor = ColumnTransformer(
    transformers=[
        ("num", "passthrough", numerical_features),
        (
            "cat",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_features
        )
    ]
)

# Random Forest model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42,
    class_weight="balanced"
)

# Create pipeline
pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("classifier", model)
])

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Train model
print("\nTraining Machine Learning Model...")

pipeline.fit(X_train, y_train)

# Predictions
predictions = pipeline.predict(X_test)

# Evaluation
accuracy = accuracy_score(y_test, predictions)

print("\nMODEL TRAINING COMPLETED!")
print("-------------------------")

print("Accuracy:", round(accuracy * 100, 2), "%")

print("\nClassification Report:")
print(classification_report(
    y_test,
    predictions,
    zero_division=0
))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, predictions))

# Save model
os.makedirs("models", exist_ok=True)

joblib.dump(
    pipeline,
    "models/customer_risk_model.pkl"
)

print("\nModel saved successfully!")
print("Location: models/customer_risk_model.pkl")