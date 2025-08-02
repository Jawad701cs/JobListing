from flask import Flask
from flask_cors import CORS
from extensions import db
from routes import crud_bp

app = Flask(__name__)
CORS(app)

app.config[
    "SQLALCHEMY_DATABASE_URI"
] = "mysql+pymysql://sql12792893:MawEUV2hSJ@sql12.freesqldatabase.com:3306/sql12792893"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)
app.register_blueprint(crud_bp)

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
