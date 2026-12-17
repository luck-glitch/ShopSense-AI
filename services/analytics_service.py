import pandas as pd

DATASET_PATH = "dataset/customer_journeys.csv"


def load_data():
    return pd.read_csv(DATASET_PATH)


# 1. CUSTOMER ANALYTICS
def analyse():

    df = load_data()

    total = len(df)

    cart_customers = len(
        df[df["Cart_Added"] == "Yes"]
    )

    abandoned = len(
        df[
            (df["Cart_Added"] == "Yes") &
            (df["Purchase_Completed"] == "No")
        ]
    )

    purchases = len(
        df[df["Purchase_Completed"] == "Yes"]
    )

    abandonment_rate = (
        abandoned / cart_customers * 100
        if cart_customers else 0
    )

    conversion_rate = (
        purchases / total * 100
        if total else 0
    )

    funnel = {
        "Product Views": total,
        "Cart Added": cart_customers,
        "Checkout Started": len(
            df[df["Checkout_Started"] == "Yes"]
        ),
        "Purchases": purchases
    }

    return {
        "total_customers": total,
        "cart_customers": cart_customers,
        "abandoned_carts": abandoned,
        "purchases": purchases,
        "cart_abandonment_rate": round(abandonment_rate, 2),
        "conversion_rate": round(conversion_rate, 2),
        "funnel": funnel
    }


# 2. FRICTION DETECTION
def detect_friction():

    df = load_data()

    issues = []

    payment_failures = len(
        df[df["Payment_Status"] == "Failed"]
    )

    delivery_concerns = len(
        df[df["Delivery_Concern"] == "Yes"]
    )

    confusion = len(
        df[df["Customer_Feedback"] == "Product Confusion"]
    )

    abandoned = len(
        df[
            (df["Cart_Added"] == "Yes") &
            (df["Purchase_Completed"] == "No")
        ]
    )

    issues.append({
        "type": "Payment Failure",
        "description": "Customers experienced payment problems.",
        "count": payment_failures
    })

    issues.append({
        "type": "Delivery Concern",
        "description": "Customers reported delivery concerns.",
        "count": delivery_concerns
    })

    issues.append({
        "type": "Product Confusion",
        "description": "Customers may need clearer product information.",
        "count": confusion
    })

    issues.append({
        "type": "Cart Abandonment",
        "description": "Customers added products but did not purchase.",
        "count": abandoned
    })

    return issues


# 3. CUSTOMER RISK PREDICTION
def predict_risk():

    df = load_data()

    predictions = []

    for _, row in df.iterrows():

        score = 0

        if row["Payment_Status"] == "Failed":
            score += 40

        if row["Delivery_Concern"] == "Yes":
            score += 25

        if row["Customer_Feedback"] == "Negative":
            score += 20

        if row["Customer_Feedback"] == "Product Confusion":
            score += 15

        if (
            row["Cart_Added"] == "Yes"
            and row["Purchase_Completed"] == "No"
        ):
            score += 20

        score = min(score, 100)

        if score >= 60:
            level = "High"
            action = "Contact customer support"

        elif score >= 30:
            level = "Medium"
            action = "Send helpful shopping information"

        else:
            level = "Low"
            action = "Continue monitoring customer journey"

        predictions.append({
            "customer_id": row["Customer_ID"],
            "risk_score": score,
            "risk_level": level,
            "recommendation": action
        })

    return predictions


# 4. RECOVERY RECOMMENDATIONS
def recovery_recommendations():

    return [
        {
            "issue": "Payment Failure",
            "recommendation": "Provide a secure payment retry option and explain accepted payment methods."
        },
        {
            "issue": "Cart Abandonment",
            "recommendation": "Send a friendly cart reminder and make checkout information clear."
        },
        {
            "issue": "Delivery Concern",
            "recommendation": "Display delivery estimates, shipping costs and order tracking information."
        },
        {
            "issue": "Product Confusion",
            "recommendation": "Provide detailed product descriptions, specifications and FAQs."
        }
    ]


# 5. RECOVERY ASSISTANT

# 5. DATA-DRIVEN AI RECOVERY ASSISTANT

def recovery_assistant(question):

    df = load_data()

    question = question.lower().strip()

    total = len(df)

    if total == 0:
        return "No customer records are available for analysis."

    # Analyse historical customer difficulties

    payment_failures = len(
        df[df["Payment_Status"] == "Failed"]
    )

    delivery_concerns = len(
        df[df["Delivery_Concern"] == "Yes"]
    )

    product_confusion = len(
        df[df["Customer_Feedback"] == "Product Confusion"]
    )

    negative_feedback = len(
        df[df["Customer_Feedback"] == "Negative"]
    )

    cart_abandonment = len(
        df[
            (df["Cart_Added"] == "Yes") &
            (df["Purchase_Completed"] == "No")
        ]
    )

    checkout_difficulties = len(
        df[
            (df["Cart_Added"] == "Yes") &
            (df["Checkout_Started"] == "No")
        ]
    )

    # Calculate percentages

    def calculate_percentage(count):
        return round((count / total) * 100, 2)

    # Store all customer problems

    problems = [
        {
            "name": "Cart Abandonment",
            "count": cart_abandonment,
            "percentage": calculate_percentage(cart_abandonment),
            "reason": "Customers added products but did not complete purchases.",
            "solution": "Simplify checkout and provide clear pricing."
        },
        {
            "name": "Negative Feedback",
            "count": negative_feedback,
            "percentage": calculate_percentage(negative_feedback),
            "reason": "Customers expressed dissatisfaction with their experience.",
            "solution": "Investigate complaints and improve customer support."
        },
        {
            "name": "Delivery Concerns",
            "count": delivery_concerns,
            "percentage": calculate_percentage(delivery_concerns),
            "reason": "Customers reported concerns about delivery.",
            "solution": "Provide delivery estimates and tracking updates."
        },
        {
            "name": "Payment Failures",
            "count": payment_failures,
            "percentage": calculate_percentage(payment_failures),
            "reason": "Customers experienced unsuccessful payments.",
            "solution": "Improve payment reliability and provide retry options."
        },
        {
            "name": "Product Confusion",
            "count": product_confusion,
            "percentage": calculate_percentage(product_confusion),
            "reason": "Customers reported confusion about products.",
            "solution": "Add clear descriptions, specifications and FAQs."
        },
        {
            "name": "Checkout Difficulties",
            "count": checkout_difficulties,
            "percentage": calculate_percentage(checkout_difficulties),
            "reason": "Customers added products but did not start checkout.",
            "solution": "Make checkout easier to find and understand."
        }
    ]

    # Rank problems by frequency

    ranked_problems = sorted(
        problems,
        key=lambda x: x["count"],
        reverse=True
    )

    # Generate top three problems

    top_three = ranked_problems[:3]

    # TOP THREE QUESTION

    if any(word in question for word in [
        "top 3", "top three", "biggest problem",
        "most common", "highest problem"
    ]):

        report = "TOP 3 CUSTOMER DIFFICULTIES\n\n"

        for index, problem in enumerate(top_three, 1):

            report += (
                f"{index}. {problem['name']}\n"
                f"Customers affected: {problem['count']}\n"
                f"Percentage: {problem['percentage']}%\n"
                f"Possible difficulty: {problem['reason']}\n"
                f"Recommended action: {problem['solution']}\n\n"
            )

        report += (
            "AI CONCLUSION:\n"
            f"The most frequently recorded issue is "
            f"{top_three[0]['name']}. "
            "Prioritise investigating this problem first."
        )

        return report

    # COMPLETE CUSTOMER ANALYSIS

    if any(word in question for word in [
        "all", "previous", "overall",
        "difficulties", "problems",
        "customers", "analyse", "analyze",
        "report", "summary"
    ]):

        report = (
            "SHOPSENSE AI - CUSTOMER INTELLIGENCE REPORT\n\n"
            f"Total customers analysed: {total}\n\n"
            "HISTORICAL CUSTOMER DIFFICULTIES:\n\n"
        )

        for index, problem in enumerate(ranked_problems, 1):

            report += (
                f"{index}. {problem['name']}\n"
                f"Customers affected: {problem['count']}\n"
                f"Percentage: {problem['percentage']}%\n\n"
            )

        report += (
            "TOP PRIORITY:\n"
            f"{top_three[0]['name']}\n\n"
            "RECOMMENDATION:\n"
            f"{top_three[0]['solution']}"
        )

        return report

    # INDIVIDUAL PROBLEM ANALYSIS

    keywords = {
        "payment": "Payment Failures",
        "failed": "Payment Failures",
        "delivery": "Delivery Concerns",
        "shipping": "Delivery Concerns",
        "cart": "Cart Abandonment",
        "abandon": "Cart Abandonment",
        "product": "Product Confusion",
        "confusion": "Product Confusion",
        "negative": "Negative Feedback",
        "feedback": "Negative Feedback",
        "complaint": "Negative Feedback",
        "checkout": "Checkout Difficulties"
    }

    selected_problem = None

    for keyword, problem_name in keywords.items():

        if keyword in question:
            selected_problem = next(
                (
                    p for p in problems
                    if p["name"] == problem_name
                ),
                None
            )
            break

    if selected_problem:

        return (
            f"CUSTOMER PROBLEM ANALYSIS\n\n"
            f"Problem: {selected_problem['name']}\n"
            f"Total customers analysed: {total}\n"
            f"Customers affected: {selected_problem['count']}\n"
            f"Percentage affected: {selected_problem['percentage']}%\n\n"
            f"IDENTIFIED DIFFICULTY:\n"
            f"{selected_problem['reason']}\n\n"
            f"RECOMMENDED RECOVERY ACTION:\n"
            f"{selected_problem['solution']}"
        )

    # GENERAL RESPONSE

    return (
        "Hello! I am your ShopSense AI Customer Recovery Assistant.\n\n"
        "I analyse previous customer records and identify shopping difficulties.\n\n"
        "Try asking:\n"
        "1. What difficulties did previous customers face?\n"
        "2. What are the top 3 customer problems?\n"
        "3. How many customers faced payment failures?\n"
        "4. Analyse delivery concerns.\n"
        "5. Why are customers abandoning carts?\n"
        "6. What improvements should we make?"
    )
