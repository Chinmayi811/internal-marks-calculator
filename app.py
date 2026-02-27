from flask import Flask
from flask_cors import CORS

from routes_students import students_bp
from routes_marks import marks_bp
from routes_subjects import subjects_bp

app = Flask(__name__)
CORS(app)

# Register all blueprints
app.register_blueprint(students_bp)
app.register_blueprint(marks_bp)
app.register_blueprint(subjects_bp)

@app.route("/")
def home():
    return {"message": "Backend is running successfully!"}

if __name__ == "__main__":
    app.run(debug=True, port=5000)
