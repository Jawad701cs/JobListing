# routes.py
from flask import Blueprint, request, jsonify
from models import Job
from extensions import db

crud_bp = Blueprint('crud_bp', __name__)

# Get all jobs
@crud_bp.route('/jobs', methods=['GET'])
def get_jobs():
    jobs = Job.query.all()
    print(f"Fetched {len(jobs)} jobs for frontend")
    return jsonify([
        {
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "location": job.location,
            "type": job.type,
            "date": job.date,
            "keywords": job.keywords
        }
        for job in jobs
    ])

# Create a new job
@crud_bp.route('/jobs', methods=['POST'])
def create_job():
    data = request.get_json()
    required_fields = ['title', 'company', 'location', 'type', 'date', 'keywords']

    if not all(field in data and data[field].strip() for field in required_fields):
        return jsonify({"error": "All fields are required"}), 400

    try:
        new_job = Job(
            title=data['title'].strip(),
            company=data['company'].strip(),
            location=data['location'].strip(),
            type=data['type'].strip(),
            date=data['date'].strip(),
            keywords=data['keywords'].strip()
        )
        db.session.add(new_job)
        db.session.commit()

        return jsonify({
            "message": "Job created successfully",
            "job": {
                "id": new_job.id,
                "title": new_job.title,
                "company": new_job.company,
                "location": new_job.location,
                "type": new_job.type,
                "date": new_job.date,
                "keywords": new_job.keywords
            }
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

# Update a job
@crud_bp.route('/jobs/<int:id>', methods=['PUT'])
def update_job(id):
    data = request.get_json()
    job = Job.query.get(id)

    if not job:
        return jsonify({"message": "Job not found"}), 404

    for field in ['title', 'company', 'location', 'type', 'date', 'keywords']:
        if field in data:
            setattr(job, field, data[field].strip())

    db.session.commit()
    return jsonify({"message": "Job updated successfully"})

# Delete a job
@crud_bp.route('/jobs/<int:id>', methods=['DELETE'])
def delete_job(id):
    job = Job.query.get(id)
    if not job:
        return jsonify({"message": "Job not found"}), 404

    db.session.delete(job)
    db.session.commit()
    return jsonify({"message": "Job deleted successfully"})
