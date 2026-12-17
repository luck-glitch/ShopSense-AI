import pandas as pd
import numpy as np
import os

# Create dataset folder
os.makedirs("dataset", exist_ok=True)

np.random.seed(42)

total_customers = 500

data = []

for i in range(1, total_customers + 1):

    product_views = np.random.randint(1, 10)

    cart_added = np.random.choice(
        ["Yes", "No"],
        p=[0.70, 0.30]
    )

    if cart_added == "Yes":
        checkout_started = np.random.choice(
            ["Yes", "No"],
            p=[0.75, 0.25]
        )
    else:
        checkout_started = "No"

    if checkout_started == "Yes":
        payment_status = np.random.choice(
            ["Success", "Failed", "Not Attempted"],
            p=[0.75, 0.15, 0.10]
        )
    else:
        payment_status = "Not Attempted"

    if payment_status == "Success":
        purchase_completed = np.random.choice(
            ["Yes", "No"],
            p=[0.90, 0.10]
        )
    else:
        purchase_completed = "No"

    delivery_concern = np.random.choice(
        ["Yes", "No"],
        p=[0.25, 0.75]
    )

    feedback = np.random.choice([
        "Positive",
        "Neutral",
        "Negative",
        "Product Confusion"
    ])

    data.append({
        "Customer_ID": f"CUST{i:04d}",
        "Product_Views": product_views,
        "Cart_Added": cart_added,
        "Checkout_Started": checkout_started,
        "Payment_Status": payment_status,
        "Delivery_Concern": delivery_concern,
        "Customer_Feedback": feedback,
        "Purchase_Completed": purchase_completed
    })

df = pd.DataFrame(data)

df.to_csv(
    "dataset/customer_journeys.csv",
    index=False
)

print("Customer dataset generated successfully!")
print(df.head())

print("\nTotal Customers:", len(df))