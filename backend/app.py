from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_pymongo import PyMongo
from bson import ObjectId

app = Flask(__name__)
CORS(app)


from flask_bcrypt import Bcrypt

app = Flask(__name__)
bcrypt = Bcrypt(app)
CORS(app)

# 🔥 MongoDB Config
app.config["MONGO_URI"] = "mongodb://localhost:27017/company_db"
mongo = PyMongo(app)


@app.route("/")
def home():
    return {"msg": "Backend running 🚀"}


users = []  # temporary storage

# ================= REGISTER =================
@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    role = data.get("role")

    if not name or not email or not password:
        return jsonify({"error": "Missing fields"}), 400

    hashed = bcrypt.generate_password_hash(password).decode('utf-8')

    users.append({
        "name": name,
        "email": email,
        "password": hashed,
        "role": role,
        "id": len(users) + 1
    })

    return jsonify({"message": "Registered successfully"})


# ================= LOGIN =================
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    for user in users:
        if user["email"] == email:
            if bcrypt.check_password_hash(user["password"], password):
                return jsonify({
                    "message": "Login success",
                    "user_id": user["id"],
                    "role": user["role"]
                })

    return jsonify({"error": "Invalid credentials"}), 401

# ================= RUN =================
if __name__ == "__main__":
    app.run(debug=True)


@app.route("/create-project", methods=["POST"])
def create_project():
    data = rzkjfhjdbequest.json

    project = {
        "name": data["name"],
        "description": data["description"],
        "skills_required": data["skills_required"],  # comma-separated
        "team_size": data["team_size"],
        "deadline": data["deadline"],
        "techlead_id": data["techlead_id"],
        "status": "Open"
    }

    mongo.db.projects.insert_one(project)
    return {"msg": "Project created"}

@app.route("/projects")
def get_projects():
    projects = list(mongo.db.projects.find())

    for p in projects:
        p["_id"] = str(p["_id"])

    return jsonify(projects)


@app.route("/apply", methods=["POST"])
def apply():
    data = request.json

    user = mongo.db.users.find_one({"_id": ObjectId(data["user_id"])})
    project = mongo.db.projects.find_one({"_id": ObjectId(data["project_id"])})

    if not user or not project:
        return {"msg": "Invalid user or project"}, 400

    emp_skills = set(user.get("skills", "").split(","))
    proj_skills = set(project.get("skills_required", "").split(","))

    match = len(emp_skills & proj_skills)
    total = len(proj_skills)

    percentage = round((match / total) * 100, 2) if total > 0 else 0

    application = {
        "user_id": data["user_id"],
        "project_id": data["project_id"],
        "match": percentage,
        "status": "Pending"
    }

    mongo.db.applications.insert_one(application)

    return {
        "msg": "Applied successfully",
        "match_percentage": percentage
    }


@app.route("/applications")
def get_applications():
    apps = list(mongo.db.applications.find())

    for a in apps:
        a["_id"] = str(a["_id"])

    return jsonify(apps)


@app.route("/update-application", methods=["POST"])
def update_application():
    data = request.json

    app_data = mongo.db.applications.find_one({"_id": ObjectId(data["application_id"])})

    mongo.db.applications.update_one(
        {"_id": ObjectId(data["application_id"])},
        {"$set": {"status": data["status"]}}
    )

    # 🔥 ADD THIS PART
    if data["status"] == "Accepted":
        mongo.db.notifications.insert_one({
            "user_id": app_data["user_id"],
            "message": "Your application has been accepted 🎉"
        })

    return {"msg": "Updated"}

@app.route("/work-log", methods=["POST"])
def work_log():
    data = request.json

    log = {
        "user_id": data["user_id"],
        "project_id": data["project_id"],
        "hours": data["hours"],
        "description": data["description"],
        "date": data["date"]
    }

    mongo.db.worklogs.insert_one(log)

    return {"msg": "Work logged successfully"}



@app.route("/worklogs")
def get_worklogs():
    logs = list(mongo.db.worklogs.find())

    result = []

    for l in logs:
        user = mongo.db.users.find_one({"_id": ObjectId(l["user_id"])})
        project = mongo.db.projects.find_one({"_id": ObjectId(l["project_id"])})

        result.append({
            "_id": str(l["_id"]),
            "user": user["name"] if user else "Unknown",
            "project": project["name"] if project else "Unknown",
            "hours": l["hours"],
            "description": l["description"],
            "date": l["date"]
        })

    return jsonify(result)



@app.route("/update-user", methods=["POST"])
def update_user():
    data = request.json

    mongo.db.users.update_one(
        {"_id": ObjectId(data["user_id"])},
        {"$set": {
            "name": data["name"],
            "email": data["email"],
            "skills": data["skills"]
        }}
    )

    return {"msg": "User updated"}  

@app.route("/toggle-user-status", methods=["POST"])
def toggle_user_status():
    data = request.json

    user = mongo.db.users.find_one({"_id": ObjectId(data["user_id"])})

    new_status = "inactive" if user.get("status") == "active" else "active"

    mongo.db.users.update_one(
        {"_id": ObjectId(data["user_id"])},
        {"$set": {"status": new_status}}
    )

    return {"msg": "Status updated", "status": new_status}

@app.route("/change-role", methods=["POST"])
def change_role():
    data = request.json

    mongo.db.users.update_one(
        {"_id": ObjectId(data["user_id"])},
        {"$set": {"role": data["role"]}}
    )

    return {"msg": "Role updated"}

@app.route("/notifications/<user_id>")
def get_notifications(user_id):
    notes = list(mongo.db.notifications.find({"user_id": user_id}))

    result = []
    for n in notes:
        result.append({
            "message": n["message"]
        })

    return jsonify(result)              


@app.route("/admin-stats")
def admin_stats():
    total_users = mongo.db.users.count_documents({})
    total_projects = mongo.db.projects.count_documents({})
    total_applications = mongo.db.applications.count_documents({})
    total_worklogs = mongo.db.worklogs.count_documents({})

    return {
        "users": mongo.db.users.count_documents({}),
        "projects": mongo.db.projects.count_documents({}),
        "applications": mongo.db.applications.count_documents({}),
        "worklogs": mongo.db.worklogs.count_documents({})
    } 


@app.route("/my-applications/<user_id>")
def my_applications(user_id):
    apps = list(mongo.db.applications.find({"user_id": user_id}))

    result = []

    for a in apps:
        project = mongo.db.projects.find_one({"_id": ObjectId(a["project_id"])})

        result.append({
            "_id": str(a["_id"]),
            "project_name": project["name"] if project else "Unknown",
            "match": a["match"],
            "status": a["status"]
        })

    return jsonify(result) 

import csv
from io import StringIO

@app.route("/upload-csv", methods=["POST"])
def upload_csv():
    file = request.files["file"]
    stream = StringIO(file.stream.read().decode("UTF8"))
    csv_reader = csv.DictReader(stream)

    for row in csv_reader:
        mongo.db.users.insert_one({
            "name": row["name"],
            "email": row["email"],
            "password": "",  # optional
            "role": "employee",
            "skills": row["skills"],
            "status": "probation"
        })

    return {"msg": "CSV uploaded successfully"}   


@app.route("/profile/<user_id>")
def get_profile(user_id):
    user = mongo.db.users.find_one({"_id": ObjectId(user_id)})

    if not user:
        return {"msg": "User not found"}, 404

    return {
        "name": user.get("name"),
        "email": user.get("email"),
        "role": user.get("role"),
        "skills": user.get("skills"),
        "status": user.get("status", "N/A")
    }  

@app.route("/users")
def get_users():
    users = list(mongo.db.users.find())

    result = []
    for u in users:
        result.append({
            "_id": str(u["_id"]),
            "name": u["name"],
            "email": u["email"],
            "role": u["role"],
            "status": u.get("status", "active")
        })

    return jsonify(result)


@app.route("/delete-user/<id>", methods=["DELETE"])
def delete_user(id):
    mongo.db.users.delete_one({"_id": ObjectId(id)})
    return {"msg": "User deleted"}  


@app.route("/techlead-projects/<user_id>")
def techlead_projects(user_id):
    projects = list(mongo.db.projects.find({"techlead_id": user_id}))

    result = []

    for p in projects:
        team_ids = p.get("team", [])
        team_names = []

        for uid in team_ids:
            user = mongo.db.users.find_one({"_id": ObjectId(uid)})
            if user:
                team_names.append(user["name"])

        result.append({
            "_id": str(p["_id"]),
            "name": p["name"],
            "status": p.get("status", "Open"),
            "team": team_names
        })

    return jsonify(result)               
     
if __name__ == "__main__":
    app.run(debug=True)