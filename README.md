# Section 6 — 認証機能付きポートフォリオ

Next.js、FastAPI、PostgreSQL、Firebase Authentication、Mastra を使ったポートフォリオです。

## 構成

- `client/`: Next.js アプリ。ポートフォリオ、問い合わせフォーム、管理画面、Mastraチャットを提供します。
- `backend/`: FastAPI。プロフィール、実績、スキル、画像、Firebase IDトークンを扱います。
- PostgreSQLとRedis: Docker Composeで起動します。公開プロフィール・実績・スキルの一覧をRedisに最大60秒キャッシュし、管理画面から更新した際に関連キャッシュを破棄します。プロフィール画像と実績画像はPostgreSQLに保存します。

## 初回設定

1. ルートの `.env.example` を `.env` にコピーし、PostgreSQL接続情報とFirebase管理者UIDを設定します。
2. `client/.env.example` を `client/.env.local` にコピーします。Firebase Webアプリ設定、Firebase Adminサービスアカウント、管理者メールアドレスを設定します。
3. Mastraチャットを使う場合は `client/.env.local` の `OPENAI_API_KEY` を設定します。キーをソースコードやGitHubへ登録しないでください。
4. Firebase AdminのサービスアカウントJSONを `backend/firebase-service-account.json` に置きます。このファイルはGit管理対象外です。

## 起動

ルートでPostgreSQLを起動します。

```powershell
docker compose up -d
```

FastAPIを起動します。

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

別のターミナルでNext.jsを起動します。

```powershell
cd client
npm install
npm run dev
```

サイトは `http://localhost:3000`、FastAPIは `http://127.0.0.1:8000` で利用します。APIのURLは `NEXT_PUBLIC_API_BASE_URL` で変更できます。

## 管理者設定

- Next.jsの管理画面はFirebaseセッションCookieを検証し、管理者以外には404を返します。
- FastAPIの管理者向け操作はIDトークンを検証し、ルート `.env` の `FIREBASE_ADMIN_UID` と照合します。
- 公開プロフィールAPIはメールアドレスを返しません。メールアドレスは認証済み管理者向けAPIから取得します。

## チャットの情報源

訪問者向けチャットは、FastAPIの公開プロフィール・実績・スキル情報を参照します。掲載情報にない内容は推測しないよう指示しています。
