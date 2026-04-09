class Config:
    SQLALCHEMY_DATABASE_URI = "mysql+pymysql://root:password@localhost/company_db1"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = "supersecretkey"