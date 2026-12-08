from database import engine, Base, SessionLocal
from models import Profile, Work, Skill, ContactMessage
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from sqlalchemy import text
from pydantic import BaseModel
from pathlib import Path
import firebase_admin
from firebase_admin import credentials, auth
from fastapi import Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

# Firebase Admin SDK 初期化
FIREBASE_CREDENTIAL_PATH = (
    Path(__file__).parent / "firebase-service-account.json"
)

if not firebase_admin._apps:
    cred = credentials.Certificate(
        str(FIREBASE_CREDENTIAL_PATH)
    )
    firebase_admin.initialize_app(cred)

# Firebase認証
security = HTTPBearer()

def verify_firebase_token(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    try:
        decoded_token = auth.verify_id_token(
            credentials.credentials
        )
        return decoded_token

    except Exception:
        raise HTTPException(
            status_code=401,
            detail="認証に失敗しました"
        )
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="My Portfolio API",
    description="Portfolio application API",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# プロフィール登録用データ
class ProfileCreate(BaseModel):
    name: str
    title: str | None = None
    bio: str | None = None
    email: str | None = None

@app.get("/")
def read_root():
    return {"message": "Portfolio API is running!"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/db-health")
def db_health():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {"database": "connected"}

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )

# スキル一覧取得
@app.get("/skills")
def get_skills():
    db = SessionLocal()
    try:
        skills = db.query(Skill).all()

        return [
            {
                "id": skill.id,
                "name": skill.name,
                "category": skill.category
            }
            for skill in skills
        ]

    finally:
        db.close()


# スキル登録
@app.post("/skills")
def create_skill(
    name: str,
    category: str,
    user: dict = Depends(verify_firebase_token)
):
    db = SessionLocal()
    try:
        new_skill = Skill(
            name=name,
            category=category
        )

        db.add(new_skill)
        db.commit()
        db.refresh(new_skill)

        return {
            "id": new_skill.id,
            "name": new_skill.name,
            "category": new_skill.category
        }
    
    finally:
        db.close()
# プロフィール取得
@app.get("/profile")
def get_profile():
    db = SessionLocal()
    try:
        profile = db.query(Profile).first()

        if not profile:
            raise HTTPException(
                status_code=404,
                detail="Profile not found"
            )

        return {
            "id": profile.id,
            "name": profile.name,
            "title": profile.title,
            "bio": profile.bio,
            "email": profile.email
        }

    finally:
        db.close()
    # プロフィール登録
@app.post("/profile")
def create_profile(profile_data: ProfileCreate):
    db = SessionLocal()
    try:
        new_profile = Profile(
            name=profile_data.name,
            title=profile_data.title,
            bio=profile_data.bio,
            email=profile_data.email
        )

        db.add(new_profile)
        db.commit()
        db.refresh(new_profile)

        return {
            "id": new_profile.id,
            "name": new_profile.name,
            "title": new_profile.title,
            "bio": new_profile.bio,
            "email": new_profile.email
        }

    finally:
        db.close()

# 制作実績一覧取得
@app.get("/works")
def get_works():
    db = SessionLocal()
    try:
        works = db.query(Work).order_by(Work.created_at.desc()).all()

        return [
            {
                "id": work.id,
                "title": work.title,
                "description": work.description,
                "image_content_type": work.image_content_type,
                "has_image": work.image_data is not None
            }
            for work in works
        ]

    finally:
        db.close()

# 作品登録用データ
class WorkCreate(BaseModel):
    title: str
    description: str | None = None


# 作品登録
# 作品登録（画像対応）
@app.post("/works")
async def create_work(
    title: str = Form(...),
    description: str = Form(""),
    image: UploadFile | None = File(None)
):
    db = SessionLocal()

    try:
        image_data = None
        image_content_type = None

        if image:
            image_data = await image.read()
            image_content_type = image.content_type

        new_work = Work(
            title=title,
            description=description,
            image_data=image_data,
            image_content_type=image_content_type
        )

        db.add(new_work)
        db.commit()
        db.refresh(new_work)

        return {
            "id": new_work.id,
            "title": new_work.title,
            "description": new_work.description,
            "has_image": new_work.image_data is not None,
            "image_content_type": new_work.image_content_type
        }

    finally:
        db.close()

# 作品画像取得
@app.get("/works/{work_id}/image")
def get_work_image(work_id: int):
    db = SessionLocal()
    try:
        work_item = db.query(Work).filter(
            Work.id == work_id
        ).first()

        if not work_item:
            raise HTTPException(
                status_code=404,
                detail="作品が見つかりません"
            )

        if not work_item.image_data:
            raise HTTPException(
                status_code=404,
                detail="画像が登録されていません"
            )

        return Response(
            content=work_item.image_data,
            media_type=work_item.image_content_type
        )

    finally:
        db.close()

# 作品画像更新
@app.put("/works/{work_id}/image")
async def update_work_image(
    work_id: int,
    image: UploadFile = File(...)
):
    db = SessionLocal()

    try:
        work_item = db.query(Work).filter(
            Work.id == work_id
        ).first()

        if not work_item:
            raise HTTPException(
                status_code=404,
                detail="作品が見つかりません"
            )

        if not image.content_type or not image.content_type.startswith("image/"):
            raise HTTPException(
                status_code=400,
                detail="画像ファイルを選択してください"
            )

        image_data = await image.read()

        if not image_data:
            raise HTTPException(
                status_code=400,
                detail="画像ファイルが空です"
            )

        work_item.image_data = image_data
        work_item.image_content_type = image.content_type

        db.commit()
        db.refresh(work_item)

        return {
            "message": "画像を更新しました",
            "id": work_item.id,
            "title": work_item.title,
            "has_image": work_item.image_data is not None,
            "image_content_type": work_item.image_content_type
        }

    finally:
        db.close()

# Firebase認証確認API
@app.get("/auth/me")
def get_current_user(
    user: dict = Depends(verify_firebase_token)
):
    return {
        "message": "認証に成功しました",
        "uid": user["uid"],
        "email": user.get("email")
    }

