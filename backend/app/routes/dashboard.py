from flask import Blueprint, request, jsonify
from sqlalchemy import or_

from app.models.role import Role
from app.models.candidate import Candidate


dashboard_bp = Blueprint(
    "dashboard_bp",
    __name__
)


# =====================================================
# DASHBOARD STATISTICS
# =====================================================

@dashboard_bp.route("/api/dashboard", methods=["GET"])
def dashboard_stats():

    # -------------------------------------------------
    # Overall statistics
    # -------------------------------------------------

    total_roles = Role.query.count()

    open_roles = Role.query.filter(
        Role.status == "Open"
    ).count()

    total_candidates = Candidate.query.count()

    unscreened = Candidate.query.filter(
        Candidate.stage == "Unscreened Candidates"
    ).count()

    pipeline = Candidate.query.filter(
        Candidate.stage == "Active Pipeline"
    ).count()

    rejected = Candidate.query.filter(
        Candidate.stage == "Rejected / NI"
    ).count()

    upcoming_interviews = Candidate.query.filter(
        Candidate.pipeline_stage == "Interview"
    ).count()


    # =================================================
    # RECRUITER-WISE SUMMARY
    #
    # Recruiter | Assigned Roles | Candidates |
    # Unscreened | Pipeline | Rejected | Interview
    # =================================================

    recruiter_data = {}


    # -------------------------------------------------
    # Get recruiters from Roles
    # -------------------------------------------------

    roles = Role.query.all()

    for role in roles:

        recruiter = (role.recruiter or "").strip()

        if not recruiter:
            continue

        if recruiter not in recruiter_data:

            recruiter_data[recruiter] = {
                "recruiter": recruiter,
                "assigned_roles": 0,
                "total_candidates": 0,
                "unscreened": 0,
                "pipeline": 0,
                "rejected": 0,
                "interview": 0
            }

        # Every role assigned to this recruiter
        recruiter_data[recruiter]["assigned_roles"] += 1


    # -------------------------------------------------
    # Get recruiters from Candidates
    # -------------------------------------------------

    candidates = Candidate.query.all()

    for candidate in candidates:

        recruiter = (candidate.recruiter or "").strip()

        if not recruiter:
            continue

        if recruiter not in recruiter_data:

            recruiter_data[recruiter] = {
                "recruiter": recruiter,
                "assigned_roles": 0,
                "total_candidates": 0,
                "unscreened": 0,
                "pipeline": 0,
                "rejected": 0,
                "interview": 0
            }


        # Total candidates
        recruiter_data[recruiter]["total_candidates"] += 1


        # Unscreened
        if candidate.stage == "Unscreened Candidates":

            recruiter_data[recruiter]["unscreened"] += 1


        # Active Pipeline
        elif candidate.stage == "Active Pipeline":

            recruiter_data[recruiter]["pipeline"] += 1


        # Rejected
        elif candidate.stage == "Rejected / NI":

            recruiter_data[recruiter]["rejected"] += 1


        # Interview
        if candidate.pipeline_stage == "Interview":

            recruiter_data[recruiter]["interview"] += 1


    # -------------------------------------------------
    # Convert dictionary to list
    # -------------------------------------------------

    recruiter_summary = list(
        recruiter_data.values()
    )


    # -------------------------------------------------
    # Sort recruiters alphabetically
    # -------------------------------------------------

    recruiter_summary.sort(
        key=lambda x: x["recruiter"].lower()
    )


    # =================================================
    # RESPONSE
    # =================================================

    return jsonify({

        "total_roles": total_roles,

        "open_roles": open_roles,

        "total_candidates": total_candidates,

        "unscreened": unscreened,

        "pipeline": pipeline,

        "rejected": rejected,

        "upcoming_interviews": upcoming_interviews,

        "recruiter_summary": recruiter_summary

    })


# =====================================================
# GLOBAL CANDIDATE SEARCH
# =====================================================

@dashboard_bp.route(
    "/api/candidates/search",
    methods=["GET"]
)
def global_candidate_search():

    keyword = request.args.get("q", "").strip()


    candidates = Candidate.query.filter(

        or_(

            Candidate.name.ilike(
                f"%{keyword}%"
            ),

            Candidate.phone.ilike(
                f"%{keyword}%"
            ),

            Candidate.email.ilike(
                f"%{keyword}%"
            ),

            Candidate.company.ilike(
                f"%{keyword}%"
            ),

            Candidate.designation.ilike(
                f"%{keyword}%"
            )

        )

    ).all()


    result = []


    for candidate in candidates:

        result.append({

            "id": candidate.id,

            "name": candidate.name,

            "designation":
                candidate.designation,

            "phone":
                candidate.phone,

            "company":
                candidate.company,

            "role":
                candidate.role.job_title
                if candidate.role
                else "",

            "status":
                candidate.stage,

            "resume_file_name":
                candidate.resume_file_name,

            "resume_file_path":
                candidate.resume_file_path

        })


    return jsonify(result)