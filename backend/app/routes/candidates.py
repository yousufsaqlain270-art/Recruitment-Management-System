from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
import os
from uuid import uuid4

from app.extensions import db
from app.models.candidate import Candidate

candidate_bp = Blueprint(
    "candidate_bp",
    __name__
)

# ============================================
# Upload Folder
# ============================================

BASE_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..")
)

UPLOAD_FOLDER = os.path.join(
    BASE_DIR,
    "uploads",
    "resumes"
)

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

ALLOWED_EXTENSIONS = {
    "pdf",
    "doc",
    "docx"
}


def allowed_file(filename):

    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower()
        in ALLOWED_EXTENSIONS
    )


# ============================================
# GET ALL
# ============================================

@candidate_bp.route("/api/candidates", methods=["GET"])
def get_candidates():

    role_id = request.args.get("role_id", type=int)

    query = Candidate.query

    if role_id is not None:
        query = query.filter_by(role_id=role_id)

    candidates = query.all()

    result = []

    for candidate in candidates:
        result.append({
            "id": candidate.id,
            "source": candidate.source,
            "recruiter": candidate.recruiter,
            "name": candidate.name,
            "linkedin": candidate.linkedin,
            "designation": candidate.designation,
            "company": candidate.company,
            "experience": candidate.experience,
            "phone": candidate.phone,
            "email": candidate.email,
            "location": candidate.location,
            "current_ctc": candidate.current_ctc,
            "expected_ctc": candidate.expected_ctc,
            "notice_period": candidate.notice_period,
            "reason_for_change": candidate.reason_for_change,
            "remarks": candidate.remarks,
            "stage": candidate.stage,
            "pipeline_stage": candidate.pipeline_stage,
            "resume_file_name": candidate.resume_file_name,
            "resume_file_path": candidate.resume_file_path,
            "role_id": candidate.role_id,
            "created_date": candidate.created_date.strftime("%Y-%m-%d")
            if candidate.created_date else ""
        })

    return jsonify(result)
# ============================================
# CREATE
# ============================================

@candidate_bp.route("/api/candidates", methods=["POST"])
def create_candidate():

    if request.content_type and "multipart/form-data" in request.content_type:

        data = request.form

    else:

        data = request.get_json()

    resume_file = request.files.get("resume")

    resume_name = None
    resume_path = None

    if resume_file and allowed_file(resume_file.filename):

        extension = resume_file.filename.rsplit(".", 1)[1]

        filename = (
            f"{uuid4().hex}.{extension}"
        )

        filepath = os.path.join(
            UPLOAD_FOLDER,
            filename
        )

        resume_file.save(filepath)

        resume_name = resume_file.filename

        resume_path = filepath

    candidate = Candidate(

        role_id=data.get("role_id"),

        source=data.get("source"),

        recruiter=data.get("recruiter"),

        name=data.get("name"),

        linkedin=data.get("linkedin"),

        designation=data.get("designation"),

        company=data.get("company"),

        experience=data.get("experience"),

        phone=data.get("phone"),

        email=data.get("email"),

        location=data.get("location"),

        current_ctc=data.get("current_ctc"),

        expected_ctc=data.get("expected_ctc"),

        notice_period=data.get("notice_period"),

        reason_for_change=data.get("reason_for_change"),

        remarks=data.get("remarks"),

        stage=data.get(
            "stage",
            "Unscreened Candidates"
        ),

        pipeline_stage=data.get(
            "pipeline_stage",
            ""
        ),

        resume_file_name=resume_name,

        resume_file_path=resume_path

    )

    db.session.add(candidate)

    db.session.commit()

    return jsonify({

        "message": "Candidate created successfully."

    }), 201


# ============================================
# UPDATE
# ============================================

@candidate_bp.route(
    "/api/candidates/<int:id>",
    methods=["PUT"]
)
def update_candidate(id):

    candidate = Candidate.query.get_or_404(id)

    data = request.get_json()

    for key, value in data.items():

        if hasattr(candidate, key):

            setattr(candidate, key, value)

    db.session.commit()

    return jsonify({

        "message": "Candidate updated successfully."

    })


# ============================================
# DELETE
# ============================================

@candidate_bp.route(
    "/api/candidates/<int:id>",
    methods=["DELETE"]
)
def delete_candidate(id):

    candidate = Candidate.query.get_or_404(id)

    if (

        candidate.resume_file_path

        and

        os.path.exists(candidate.resume_file_path)

    ):

        os.remove(candidate.resume_file_path)

    db.session.delete(candidate)

    db.session.commit()

    return jsonify({

        "message": "Candidate deleted successfully."

    })