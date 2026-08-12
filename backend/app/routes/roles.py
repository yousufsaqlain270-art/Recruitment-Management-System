from flask import Blueprint, request, jsonify, session

from app.extensions import db
from app.models.role import Role
from app.models.user import User
from app.models.role_recruiter import RoleRecruiter


role_bp = Blueprint("role_bp", __name__)


# =====================================================
# CURRENT LOGGED-IN USER
# =====================================================

def get_current_user():

    user_id = session.get("user_id")

    if not user_id:
        return None

    return User.query.get(user_id)


# =====================================================
# FORMAT ROLE
# =====================================================

def format_role(role):

    return {
        "id": role.id,
        "role_code": role.role_code,
        "job_title": role.job_title,
        "client": role.client,
        "recruiter": role.recruiter,
        "status": role.status,

        "hiring_manager": role.hiring_manager or "",
        "experience": role.experience or "",
        "budget": role.budget or "",
        "location": role.location or "",

        "job_description": role.job_description or "",

        "jd_file_name": role.jd_file_name or "",
        "jd_file": role.jd_file_path or "",

        "user_id": role.user_id,

        "created_date": (
            role.created_date.strftime("%Y-%m-%d")
            if role.created_date
            else ""
        )
    }


# =====================================================
# GET ALL ROLES
# =====================================================

@role_bp.route("/api/roles", methods=["GET"])
def get_roles():

    user = get_current_user()

    if not user:
        return jsonify({
            "message": "Authentication required."
        }), 401

    # ALL logged-in users can see all roles.
    # My Roles is handled separately.

    roles = Role.query.order_by(
        Role.id.desc()
    ).all()

    return jsonify([
        format_role(role)
        for role in roles
    ]), 200


# =====================================================
# GET MY ROLES
# =====================================================

@role_bp.route("/api/my-roles", methods=["GET"])
def get_my_roles():

    user = get_current_user()

    if not user:
        return jsonify({
            "message": "Authentication required."
        }), 401

    assignments = RoleRecruiter.query.filter_by(
        user_id=user.id
    ).all()

    role_ids = [
        assignment.role_id
        for assignment in assignments
    ]

    if not role_ids:
        return jsonify([]), 200

    roles = Role.query.filter(
        Role.id.in_(role_ids)
    ).order_by(
        Role.id.desc()
    ).all()

    return jsonify([
        format_role(role)
        for role in roles
    ]), 200


# =====================================================
# GET RECRUITERS
# =====================================================

@role_bp.route("/api/recruiters", methods=["GET"])
def get_recruiters():

    user = get_current_user()

    if not user:
        return jsonify({
            "message": "Authentication required."
        }), 401

    # Only Admin/Superuser

    if user.role != "Superuser":
        return jsonify({
            "message":
                "You do not have permission to view recruiters."
        }), 403

    recruiters = User.query.filter_by(
        role="Recruiter"
    ).order_by(
        User.full_name.asc()
    ).all()

    result = []

    for recruiter in recruiters:

        result.append({
            "id": recruiter.id,
            "username": recruiter.username,
            "full_name": recruiter.full_name,
            "email": recruiter.email,
            "role": recruiter.role
        })

    return jsonify(result), 200


# =====================================================
# GET RECRUITERS ASSIGNED TO ROLE
# =====================================================

@role_bp.route(
    "/api/roles/<int:id>/recruiters",
    methods=["GET"]
)
def get_role_recruiters(id):

    user = get_current_user()

    if not user:
        return jsonify({
            "message": "Authentication required."
        }), 401

    role = Role.query.get_or_404(id)

    # Recruiter can only inspect assignments
    # for a role assigned to them.

    if user.role != "Superuser":

        assigned = RoleRecruiter.query.filter_by(
            role_id=role.id,
            user_id=user.id
        ).first()

        if not assigned:
            return jsonify({
                "message":
                    "You do not have access to this role."
            }), 403

    assignments = RoleRecruiter.query.filter_by(
        role_id=role.id
    ).all()

    result = []

    for assignment in assignments:

        recruiter = User.query.get(
            assignment.user_id
        )

        if recruiter:

            result.append({
                "id": recruiter.id,
                "username": recruiter.username,
                "full_name": recruiter.full_name,
                "email": recruiter.email,
                "role": recruiter.role
            })

    return jsonify(result), 200


# =====================================================
# CREATE ROLE
# =====================================================

@role_bp.route(
    "/api/roles",
    methods=["POST"]
)
def add_role():

    user = get_current_user()

    if not user:
        return jsonify({
            "message": "Authentication required."
        }), 401

    data = request.get_json() or {}

    job_title = str(
        data.get("job_title", "")
    ).strip()

    client = str(
        data.get("client", "")
    ).strip()

    recruiter = str(
        data.get("recruiter", "")
    ).strip()

    if not job_title:
        return jsonify({
            "message": "Job title is required."
        }), 400

    if not client:
        return jsonify({
            "message": "Client is required."
        }), 400

    if not recruiter:
        return jsonify({
            "message": "Recruiter is required."
        }), 400

    # =================================================
    # ROLE CODE
    # =================================================

    last_role = Role.query.order_by(
        Role.id.desc()
    ).first()

    next_number = (
        1
        if not last_role
        else last_role.id + 1
    )

    # =================================================
    # CREATE
    # =================================================

    role = Role(
        role_code=f"RMS-{next_number:03}",

        job_title=job_title,

        client=client,

        recruiter=recruiter,

        status=data.get(
            "status",
            "Open"
        ),

        hiring_manager=data.get(
            "hiring_manager",
            ""
        ),

        experience=data.get(
            "experience",
            ""
        ),

        budget=data.get(
            "budget",
            ""
        ),

        location=data.get(
            "location",
            ""
        ),

        job_description=data.get(
            "job_description",
            ""
        ),

        jd_file_name=data.get(
            "jd_file_name",
            ""
        ),

        jd_file_path=data.get(
            "jd_file",
            ""
        ),

        # Creator/audit owner.
        # This does NOT determine My Roles.

        user_id=user.id
    )

    db.session.add(role)

    db.session.commit()

    return jsonify({
        "message":
            "Role created successfully.",

        "role":
            format_role(role)

    }), 201


# =====================================================
# UPDATE ROLE
# =====================================================

@role_bp.route(
    "/api/roles/<int:id>",
    methods=["PUT"]
)
def update_role(id):

    user = get_current_user()

    if not user:
        return jsonify({
            "message":
                "Authentication required."
        }), 401

    role = Role.query.get_or_404(id)

    # Admin can edit everything.
    # Recruiter can edit only roles they created.

    if (
        user.role != "Superuser"
        and role.user_id != user.id
    ):
        return jsonify({
            "message":
                "You do not have permission to edit this role."
        }), 403

    data = request.get_json() or {}

    if "job_title" in data:
        role.job_title = data.get(
            "job_title"
        )

    if "client" in data:
        role.client = data.get(
            "client"
        )

    if "recruiter" in data:
        role.recruiter = data.get(
            "recruiter"
        )

    if "status" in data:
        role.status = data.get(
            "status"
        )

    if "hiring_manager" in data:
        role.hiring_manager = data.get(
            "hiring_manager"
        )

    if "experience" in data:
        role.experience = data.get(
            "experience"
        )

    if "budget" in data:
        role.budget = data.get(
            "budget"
        )

    if "location" in data:
        role.location = data.get(
            "location"
        )

    if "job_description" in data:
        role.job_description = data.get(
            "job_description"
        )

    if "jd_file_name" in data:
        role.jd_file_name = data.get(
            "jd_file_name"
        )

    if "jd_file" in data:
        role.jd_file_path = data.get(
            "jd_file"
        )

    db.session.commit()

    return jsonify({
        "message":
            "Role updated successfully."
    }), 200


# =====================================================
# DELETE ROLE
# =====================================================

@role_bp.route(
    "/api/roles/<int:id>",
    methods=["DELETE"]
)
def delete_role(id):

    user = get_current_user()

    if not user:
        return jsonify({
            "message":
                "Authentication required."
        }), 401

    role = Role.query.get_or_404(id)

    # Admin can delete all roles.
    # Recruiter can delete only roles they created.

    if (
        user.role != "Superuser"
        and role.user_id != user.id
    ):
        return jsonify({
            "message":
                "You do not have permission to delete this role."
        }), 403

    # Delete recruiter assignments first.

    RoleRecruiter.query.filter_by(
        role_id=role.id
    ).delete(
        synchronize_session=False
    )

    db.session.delete(role)

    db.session.commit()

    return jsonify({
        "message":
            "Role deleted successfully."
    }), 200


# =====================================================
# ASSIGN RECRUITER TO ROLE
# =====================================================

@role_bp.route(
    "/api/roles/<int:id>/recruiters",
    methods=["POST"]
)
def assign_recruiter(id):

    user = get_current_user()

    if not user:
        return jsonify({
            "message":
                "Authentication required."
        }), 401

    # ONLY ADMIN

    if user.role != "Superuser":
        return jsonify({
            "message":
                "Only Admin can assign recruiters."
        }), 403

    role = Role.query.get_or_404(id)

    data = request.get_json() or {}

    recruiter_id = data.get(
        "user_id"
    )

    if not recruiter_id:
        return jsonify({
            "message":
                "Recruiter user ID is required."
        }), 400

    recruiter = User.query.filter_by(
        id=recruiter_id,
        role="Recruiter"
    ).first()

    if not recruiter:
        return jsonify({
            "message":
                "Recruiter not found."
        }), 404

    # Prevent duplicate assignment.

    existing = RoleRecruiter.query.filter_by(
        role_id=role.id,
        user_id=recruiter.id
    ).first()

    if existing:
        return jsonify({
            "message":
                "Recruiter is already assigned to this role."
        }), 409

    assignment = RoleRecruiter(
        role_id=role.id,
        user_id=recruiter.id
    )

    db.session.add(assignment)

    db.session.commit()

    return jsonify({
        "message":
            "Recruiter assigned successfully.",

        "assignment": {
            "id": assignment.id,
            "role_id": assignment.role_id,
            "user_id": assignment.user_id
        }

    }), 201


# =====================================================
# REMOVE RECRUITER FROM ROLE
# =====================================================

@role_bp.route(
    "/api/roles/<int:id>/recruiters/<int:user_id>",
    methods=["DELETE"]
)
def remove_recruiter(id, user_id):

    user = get_current_user()

    if not user:
        return jsonify({
            "message":
                "Authentication required."
        }), 401

    # ONLY ADMIN

    if user.role != "Superuser":
        return jsonify({
            "message":
                "Only Admin can remove recruiter assignments."
        }), 403

    role = Role.query.get_or_404(id)

    assignment = RoleRecruiter.query.filter_by(
        role_id=role.id,
        user_id=user_id
    ).first()

    if not assignment:
        return jsonify({
            "message":
                "Recruiter is not assigned to this role."
        }), 404

    db.session.delete(
        assignment
    )

    db.session.commit()

    return jsonify({
        "message":
            "Recruiter removed successfully."
    }), 200