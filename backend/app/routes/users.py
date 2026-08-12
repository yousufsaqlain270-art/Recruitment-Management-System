from flask import Blueprint, request, jsonify, session
from werkzeug.security import generate_password_hash

from app.extensions import db
from app.models.user import User


user_bp = Blueprint(
    "user_bp",
    __name__
)


# =====================================================
# HELPER — CURRENT LOGGED-IN USER
# =====================================================

def get_current_user():

    user_id = session.get("user_id")

    if not user_id:
        return None

    return User.query.get(user_id)


# =====================================================
# HELPER — CHECK SUPERUSER
# =====================================================

def require_superuser():

    user = get_current_user()

    if not user:

        return None, (
            jsonify({
                "message": "Authentication required."
            }),
            401
        )

    if user.role != "Superuser":

        return None, (
            jsonify({
                "message":
                    "Only Superuser/Admin can manage users."
            }),
            403
        )

    return user, None


# =====================================================
# GET ALL USERS
# =====================================================

@user_bp.route(
    "/api/users",
    methods=["GET"]
)
def get_users():

    user = get_current_user()

    if not user:

        return jsonify({
            "message": "Authentication required."
        }), 401

    users = User.query.order_by(
        User.id.desc()
    ).all()

    result = []

    for user in users:

        result.append({

            "id": user.id,

            "username": user.username,

            "full_name": user.full_name,

            "email": user.email,

            "role": user.role

        })

    return jsonify(result), 200


# =====================================================
# CREATE USER
# SUPERUSER ONLY
# =====================================================

@user_bp.route(
    "/api/users",
    methods=["POST"]
)
def create_user():

    _, error = require_superuser()

    if error:
        return error

    data = request.get_json() or {}

    full_name = data.get(
        "full_name",
        ""
    ).strip()

    username = data.get(
        "username",
        ""
    ).strip()

    email = data.get(
        "email",
        ""
    ).strip()

    password = data.get(
        "password",
        ""
    )

    role = data.get(
        "role",
        "Recruiter"
    ).strip()


    # =================================================
    # VALIDATION
    # =================================================

    if not full_name:

        return jsonify({
            "message": "Full name is required."
        }), 400


    if not username:

        return jsonify({
            "message": "Username is required."
        }), 400


    if not email:

        return jsonify({
            "message": "Email is required."
        }), 400


    if not password:

        return jsonify({
            "message": "Password is required."
        }), 400


    if len(password) < 6:

        return jsonify({
            "message":
                "Password must be at least 6 characters."
        }), 400


    # =================================================
    # ROLE VALIDATION
    # =================================================

    if role not in [
        "Recruiter",
        "Superuser"
    ]:

        role = "Recruiter"


    # =================================================
    # CHECK USERNAME
    # =================================================

    existing_username = User.query.filter_by(
        username=username
    ).first()

    if existing_username:

        return jsonify({
            "message":
                "Username already exists."
        }), 409


    # =================================================
    # CHECK EMAIL
    # =================================================

    existing_email = User.query.filter_by(
        email=email
    ).first()

    if existing_email:

        return jsonify({
            "message":
                "Email already exists."
        }), 409


    # =================================================
    # CREATE USER
    # =================================================

    user = User(

        username=username,

        password=generate_password_hash(
            password
        ),

        full_name=full_name,

        email=email,

        role=role

    )


    db.session.add(user)

    db.session.commit()


    return jsonify({

        "message":
            "User created successfully.",

        "user": {

            "id": user.id,

            "username": user.username,

            "full_name": user.full_name,

            "email": user.email,

            "role": user.role

        }

    }), 201


# =====================================================
# UPDATE USER
# SUPERUSER ONLY
# =====================================================

@user_bp.route(
    "/api/users/<int:user_id>",
    methods=["PUT"]
)
def update_user(user_id):

    current_user, error = require_superuser()

    if error:
        return error

    user = User.query.get(user_id)

    if not user:

        return jsonify({
            "message": "User not found."
        }), 404


    data = request.get_json() or {}


    full_name = data.get(
        "full_name",
        user.full_name
    ).strip()

    username = data.get(
        "username",
        user.username
    ).strip()

    email = data.get(
        "email",
        user.email
    ).strip()

    role = data.get(
        "role",
        user.role
    ).strip()


    # =================================================
    # VALIDATION
    # =================================================

    if not full_name:

        return jsonify({
            "message":
                "Full name is required."
        }), 400


    if not username:

        return jsonify({
            "message":
                "Username is required."
        }), 400


    if not email:

        return jsonify({
            "message":
                "Email is required."
        }), 400


    if role not in [
        "Recruiter",
        "Superuser"
    ]:

        return jsonify({
            "message":
                "Invalid user role."
        }), 400


    # =================================================
    # USERNAME DUPLICATE CHECK
    # =================================================

    existing_username = User.query.filter(
        User.username == username,
        User.id != user_id
    ).first()

    if existing_username:

        return jsonify({
            "message":
                "Username already exists."
        }), 409


    # =================================================
    # EMAIL DUPLICATE CHECK
    # =================================================

    existing_email = User.query.filter(
        User.email == email,
        User.id != user_id
    ).first()

    if existing_email:

        return jsonify({
            "message":
                "Email already exists."
        }), 409


    # =================================================
    # PREVENT SELF ROLE CHANGE
    # =================================================

    if (
        user.id == current_user.id
        and role != current_user.role
    ):

        return jsonify({
            "message":
                "You cannot change your own role."
        }), 400


    # =================================================
    # UPDATE
    # =================================================

    user.full_name = full_name

    user.username = username

    user.email = email

    user.role = role


    db.session.commit()


    return jsonify({

        "message":
            "User updated successfully.",

        "user": {

            "id": user.id,

            "username": user.username,

            "full_name": user.full_name,

            "email": user.email,

            "role": user.role

        }

    }), 200


# =====================================================
# RESET USER PASSWORD
# SUPERUSER ONLY
# =====================================================

@user_bp.route(
    "/api/users/<int:user_id>/reset-password",
    methods=["PUT"]
)
def reset_user_password(user_id):

    _, error = require_superuser()

    if error:
        return error

    user = User.query.get(user_id)

    if not user:

        return jsonify({
            "message":
                "User not found."
        }), 404


    data = request.get_json() or {}

    password = data.get(
        "password",
        ""
    )


    # =================================================
    # VALIDATION
    # =================================================

    if not password:

        return jsonify({
            "message":
                "New password is required."
        }), 400


    if len(password) < 6:

        return jsonify({
            "message":
                "Password must be at least 6 characters."
        }), 400


    # =================================================
    # UPDATE PASSWORD
    # =================================================

    user.password = generate_password_hash(
        password
    )


    db.session.commit()


    return jsonify({

        "message":
            "Password reset successfully."

    }), 200


# =====================================================
# DELETE USER
# SUPERUSER ONLY
# =====================================================

@user_bp.route(
    "/api/users/<int:user_id>",
    methods=["DELETE"]
)
def delete_user(user_id):

    current_user, error = require_superuser()

    if error:
        return error

    user = User.query.get(user_id)

    if not user:

        return jsonify({
            "message":
                "User not found."
        }), 404


    # =================================================
    # PREVENT SELF DELETE
    # =================================================

    if user.id == current_user.id:

        return jsonify({
            "message":
                "You cannot delete your own account."
        }), 400


    # =================================================
    # PREVENT SUPERUSER DELETE
    # =================================================

    if user.role == "Superuser":

        return jsonify({
            "message":
                "Superuser accounts cannot be deleted."
        }), 403


    # =================================================
    # DELETE
    # =================================================

    db.session.delete(user)

    db.session.commit()


    return jsonify({

        "message":
            "User deleted successfully."

    }), 200