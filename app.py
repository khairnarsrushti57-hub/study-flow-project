from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/planner")
def planner():
    return render_template("planner.html")


@app.route("/subjects")
def subjects():
    return render_template("subjects.html")


@app.route("/login")
def login():
    return render_template("login.html")


@app.route("/signup")
def signup():
    return render_template("signup.html")


@app.route("/java")
def java():
    return render_template("java.html")


@app.route("/python")
def python():
    return render_template("python.html")


@app.route("/oop")
def oop():
    return render_template("oop.html")


@app.route("/dbms")
def dbms():
    return render_template("dbms.html")

@app.route("/developer")
def developer():
    return render_template("developer.html")


if __name__ == "__main__":
    app.run(debug=True)