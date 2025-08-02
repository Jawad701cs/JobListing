# models.py
from extensions import db

class Job(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(120), nullable=False)
    company = db.Column(db.String(120), nullable=False)
    location = db.Column(db.String(120), nullable=False)
    type = db.Column(db.String(50), nullable=False)
    date = db.Column(db.String(50), nullable=False)
    keywords = db.Column(db.String(250), nullable=False)
