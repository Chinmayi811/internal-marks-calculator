from flask import Blueprint, request, jsonify
from supabase_client import supabase

subjects_bp = Blueprint("subjects", __name__)

# -------------------------
# GET subjects
# /api/subjects?semester=6&department=BCA
# -------------------------
@subjects_bp.route("/api/subjects", methods=["GET"])
def get_subjects():
    try:
        semester = request.args.get("semester")
        department = request.args.get("department")

        query = supabase.table("subjects").select("*").order("subject_code")

        if semester:
            query = query.eq("semester", int(semester))

        if department:
            query = query.eq("department", department)

        result = query.execute()
        return jsonify(result.data), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# -------------------------
# POST create subject
# -------------------------
@subjects_bp.route("/api/subjects", methods=["POST"])
def create_subject():
    try:
        data = request.json

        subject_code = data.get("subject_code")
        subject_name = data.get("subject_name")
        semester = data.get("semester")
        department = data.get("department")

        if not subject_code or not subject_name or not semester or not department:
            return jsonify({
                "error": "subject_code, subject_name, semester, department are required"
            }), 400

        # Convert semester to int
        semester = int(semester)

        # Check if subject already exists
        existing = supabase.table("subjects").select("*").eq("subject_code", subject_code).execute()

        if existing.data:
            return jsonify({
                "message": "Subject already exists",
                "subject": existing.data[0]
            }), 200

        insert_result = supabase.table("subjects").insert({
            "subject_code": subject_code,
            "subject_name": subject_name,
            "semester": semester,
            "department": department
        }).execute()

        return jsonify({
            "message": "Subject created",
            "subject": insert_result.data[0]
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500
