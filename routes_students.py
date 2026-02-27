from flask import Blueprint, request, jsonify
from supabase_client import supabase
import re

students_bp = Blueprint("students", __name__)

@students_bp.route("/api/students", methods=["GET"])
def get_all_students():
    try:
        result = supabase.table("students").select("*").order("created_at", desc=True).execute()
        return jsonify(result.data), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@students_bp.route("/api/students", methods=["POST"])
def create_student():
    try:
        data = request.json
        print("Incoming JSON:", data)

        # Accept both formats
        usn = data.get("usn") or data.get("roll_no")
        name = data.get("name")
        department = data.get("department", "")

        semester_raw = data.get("semester") or data.get("class_name")

        # Convert semester to int safely
        semester = None
        if semester_raw:
            match = re.search(r"\d+", str(semester_raw))
            if match:
                semester = int(match.group())

        if not usn or not name:
            return jsonify({"error": "usn/roll_no and name are required"}), 400

        # ✅ Check if student already exists
        existing = supabase.table("students").select("*").eq("usn", usn).execute()

        if existing.data:
            return jsonify({
                "message": "Student already exists",
                "student": existing.data[0]
            }), 200

        # Insert new student
        insert_result = supabase.table("students").insert({
            "usn": usn,
            "name": name,
            "department": department,
            "semester": semester
        }).execute()

        return jsonify({
            "message": "Student created",
            "student": insert_result.data[0]
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500
