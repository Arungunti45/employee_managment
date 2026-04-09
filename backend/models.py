from extensions import db

# 🔹 USER TABLE (All roles in one table)
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    email = db.Column(db.String(100), unique=True)
    password = db.Column(db.String(200))
    role = db.Column(db.String(50))  # admin / techlead / employee
    skills = db.Column(db.String(200))
    status = db.Column(db.String(50))  # probation / completed / assigned


# 🔹 PROJECT TABLE
class Project(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    description = db.Column(db.String(200))
    skills_required = db.Column(db.String(200))
    team_size = db.Column(db.Integer)
    deadline = db.Column(db.String(50))
    status = db.Column(db.String(50))  # open / in_progress / closed
    techlead_id = db.Column(db.Integer)


# 🔹 APPLICATION TABLE
class Application(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer)
    project_id = db.Column(db.Integer)
    match_percentage = db.Column(db.Float)
    status = db.Column(db.String(50))  # pending / accepted / rejected


# 🔹 WORK LOG TABLE
class WorkLog(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer)
    project_id = db.Column(db.Integer)
    hours = db.Column(db.Integer)
    description = db.Column(db.String(200))
    date = db.Column(db.String(50))