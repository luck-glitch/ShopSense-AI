from flask import Flask, render_template, jsonify, request, redirect
from services.analytics_service import (
    analyse,
    load_data,
    detect_friction,
    predict_risk,
    recovery_recommendations,
    recovery_assistant
)

app = Flask(__name__)


# LOGIN PAGE
@app.route("/")
@app.route("/login")
def login():
    return render_template("login.html")


# ABOUT PAGE
@app.route("/about")
def about():
    return render_template("about.html")


# DASHBOARD PAGE
@app.route("/dashboard")
def dashboard():
    return render_template("index.html")


# ANALYTICS API
@app.route("/api/analytics")
def analytics():
    try:
        return jsonify(analyse())
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# CUSTOMER JOURNEYS
@app.route("/api/journeys")
def journeys():
    try:
        return jsonify(load_data().to_dict(orient="records"))
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# FRICTION DETECTION
@app.route("/api/frictions")
def frictions():
    try:
        return jsonify(detect_friction())
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# RISK PREDICTION
@app.route("/api/predictions")
def predictions():
    try:
        return jsonify(predict_risk())
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# RECOVERY RECOMMENDATIONS
@app.route("/api/recommendations")
def recommendations():
    try:
        return jsonify(recovery_recommendations())
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# AI ASSISTANT
@app.route("/api/assistant", methods=["POST"])
def assistant():
    try:
        data = request.get_json() or {}
        question = data.get("message", "")
        return jsonify({
            "answer": recovery_assistant(question)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# FEATURE PAGES
@app.route("/<page>")
def feature_page(page):
    pages = [
        "journey",
        "friction",
        "prediction",
        "recovery",
        "assistant"
    ]

    if page in pages:
        return render_template(page + ".html")

    return "Page not found", 404


if __name__ == "__main__":
    app.run(debug=True)