from flask import Blueprint, request, jsonify
from supabase_client import supabase
from utils import calculate_internal

marks_bp = Blueprint("marks", __name__)

# -------------------------
# POST save marks
# -------------------------
@marks_bp.route("/api/marks", methods=["POST"])
def save_marks():
    try:
        data = request.json

        usn = data.get("usn")
        subject_code = data.get("subject_code")
        subject_name = data.get("subject_name")

        cie1 = data.get("cie1", 0)
        cie2 = data.get("cie2", 0)
        assignment = data.get("assignment", 0)
        quiz = data.get("quiz", 0)

        if not usn or not subject_code or not subject_name:
            return jsonify({"error": "usn, subject_code, subject_name required"}), 400

        # Find student
        student_result = supabase.table("students").select("id").eq("usn", usn).execute()

        if not student_result.data:
            return jsonify({"error": "Student not found"}), 404

        student_id = student_result.data[0]["id"]

        total_internal = calculate_internal(cie1, cie2, assignment, quiz)

        insert_result = supabase.table("marks").insert({
            "student_id": student_id,
            "subject_code": subject_code,
            "subject_name": subject_name,
            "cie1": cie1,
            "cie2": cie2,
            "assignment": assignment,
            "quiz": quiz,
            "total_internal": total_internal
        }).execute()

        return jsonify(insert_result.data[0]), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# -------------------------
# GET marks by USN
# -------------------------
@marks_bp.route("/api/marks/<usn>", methods=["GET"])
def get_marks_by_usn(usn):
    try:
        student_result = supabase.table("students").select("*").eq("usn", usn).execute()

        if not student_result.data:
            return jsonify({"error": "Student not found"}), 404

        student = student_result.data[0]

        marks_result = supabase.table("marks").select("*").eq("student_id", student["id"]).execute()

        return jsonify({
            "student": student,
            "marks": marks_result.data
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
