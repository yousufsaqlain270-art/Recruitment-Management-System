from flask import Blueprint, request, jsonify

from app.extensions import db
from app.models.role import Role

role_bp = Blueprint(
    "role_bp",
    __name__
)

# =====================================================
# GET ALL ROLES
# =====================================================

@role_bp.route("/api/roles", methods=["GET"])
def get_roles():

    roles = Role.query.all()

    result = []

    for role in roles:

        result.append({

    "id": role.id,
    "role_code": role.role_code,
    "job_title": role.job_title,
    "client": role.client,
    "recruiter": role.recruiter,
    "status": role.status,

    "job_description": role.job_description,
    "jd_file_name": role.jd_file_name,
    "jd_file": role.jd_file_path,

    "created_date": role.created_date.strftime("%Y-%m-%d")
    if role.created_date else ""

})

    return jsonify(result)


# =====================================================
# ADD ROLE
# =====================================================

@role_bp.route("/api/roles", methods=["POST"])
def add_role():

    data = request.get_json()

    # Find last role
    last_role = Role.query.order_by(Role.id.desc()).first()

    # Generate next RMS code
    next_number = 1 if not last_role else last_role.id + 1

    # Create role
    role = Role(
    role_code=f"RMS-{next_number:03}",

    job_title=data.get("job_title"),

    client=data.get("client"),

    recruiter=data.get("recruiter"),

    status=data.get("status", "Open"),

    job_description=data.get("job_description"),

    jd_file_name=data.get("jd_file_name"),

    jd_file_path=data.get("jd_file"),

    user_id=data.get("user_id", 1)
)

    db.session.add(role)
    db.session.commit()

    return jsonify({
    "id": role.id,
    "role_code": role.role_code,
    "job_title": role.job_title,
    "client": role.client,
    "recruiter": role.recruiter,
    "status": role.status
}), 201

# =====================================================
# UPDATE ROLE
# =====================================================

@role_bp.route("/api/roles/<int:id>", methods=["PUT"])
def update_role(id):

    role = Role.query.get_or_404(id)

    data = request.get_json()

    role.job_title = data.get("job_title")

    role.client = data.get("client")

    role.recruiter = data.get("recruiter")

    role.status = data.get("status")
    role.job_description = data.get("job_description")

    role.jd_file_name = data.get("jd_file_name")

    role.jd_file_path = data.get("jd_file")

    db.session.commit()

    return jsonify({

        "message": "Role updated successfully."

    })


# =====================================================
# DELETE ROLE
# =====================================================

@role_bp.route("/api/roles/<int:id>", methods=["DELETE"])
def delete_role(id):

    role = Role.query.get_or_404(id)

    db.session.delete(role)

    db.session.commit()

    return jsonify({

        "message": "Role deleted successfully."

    })