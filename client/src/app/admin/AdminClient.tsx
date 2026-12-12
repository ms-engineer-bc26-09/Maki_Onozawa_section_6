"use client";

import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState, type FormEvent } from "react";
import { auth } from "@/lib/firebase";
import { API_BASE_URL } from "@/lib/api";

type ProfileForm = {
  name: string;
  title: string;
  bio: string;
  email: string;
};

type WorkItem = {
  id: number;
  title: string;
  description: string | null;
  has_image: boolean;
};

type SkillItem = {
  id: number;
  name: string;
  category: string | null;
};

const emptyProfile: ProfileForm = { name: "", title: "", bio: "", email: "" };

async function getErrorMessage(response: Response, fallback: string) {
  const data = await response.json().catch(() => ({}));
  return data.detail || data.error || fallback;
}

export default function AdminClient({ email }: { email: string }) {
  const [idToken, setIdToken] = useState("");
  const [profile, setProfile] = useState<ProfileForm>(emptyProfile);
  const [profileExists, setProfileExists] = useState(false);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [hasProfileImage, setHasProfileImage] = useState(false);
  const [works, setWorks] = useState<WorkItem[]>([]);
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [newWork, setNewWork] = useState({ title: "", description: "" });
  const [newWorkImage, setNewWorkImage] = useState<File | null>(null);
  const [newSkill, setNewSkill] = useState({ name: "", category: "" });
  const [status, setStatus] = useState("管理データを読み込んでいます...");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => onAuthStateChanged(auth, (user) => {
    if (!user) {
      setStatus("Firebaseログイン状態を確認できません。再ログインしてください。");
      return;
    }
    void user.getIdToken().then(setIdToken).catch(() => {
      setStatus("認証トークンを取得できませんでした。再ログインしてください。");
    });
  }), []);

  useEffect(() => {
    if (!idToken) return;
    const headers = { Authorization: `Bearer ${idToken}` };

    const loadContent = async () => {
      try {
        const [profileResponse, privateResponse, worksResponse, skillsResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/profile`, { cache: "no-store" }),
          fetch(`${API_BASE_URL}/profile/private`, { headers, cache: "no-store" }),
          fetch(`${API_BASE_URL}/works`, { cache: "no-store" }),
          fetch(`${API_BASE_URL}/skills`, { cache: "no-store" }),
        ]);

        if (!worksResponse.ok || !skillsResponse.ok) {
          throw new Error("実績またはスキルの読み込みに失敗しました。");
        }
        if (!privateResponse.ok && privateResponse.status !== 404) {
          throw new Error(await getErrorMessage(privateResponse, "管理者情報を取得できませんでした。"));
        }

        if (profileResponse.ok) {
          const data = await profileResponse.json();
          setProfileExists(true);
          setHasProfileImage(Boolean(data.has_image));
          const privateData = privateResponse.ok ? await privateResponse.json() : {};
          setProfile({
            name: data.name ?? "",
            title: data.title ?? "",
            bio: data.bio ?? "",
            email: privateData.email ?? "",
          });
        } else if (profileResponse.status === 404) {
          setProfileExists(false);
          setHasProfileImage(false);
          setProfile(emptyProfile);
        } else {
          throw new Error("プロフィールの読み込みに失敗しました。");
        }

        setWorks(await worksResponse.json());
        setSkills(await skillsResponse.json());
        setStatus("管理データを読み込みました。");
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "管理データを読み込めませんでした。");
      }
    };

    void loadContent();
  }, [idToken]);

  const authHeaders = () => ({ Authorization: `Bearer ${idToken}` });

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/session", { method: "DELETE" });
      if (!response.ok) throw new Error("ログアウトに失敗しました。");
      await signOut(auth);
      window.location.href = "/login";
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "ログアウトに失敗しました。");
    }
  };

  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!idToken) return;
    setIsSaving(true);
    try {
      const response = await fetch(`${API_BASE_URL}/profile`, {
        method: profileExists ? "PUT" : "POST",
        headers: { ...authHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (!response.ok) throw new Error(await getErrorMessage(response, "プロフィールを保存できませんでした。"));
      setProfileExists(true);

      if (profileImage) {
        const formData = new FormData();
        formData.append("image", profileImage);
        const imageResponse = await fetch(`${API_BASE_URL}/profile/image`, {
          method: "PUT",
          headers: authHeaders(),
          body: formData,
        });
        if (!imageResponse.ok) throw new Error(await getErrorMessage(imageResponse, "プロフィール画像を保存できませんでした。"));
        setHasProfileImage(true);
        setProfileImage(null);
      }
      setStatus("プロフィールを保存しました。");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "プロフィールを保存できませんでした。");
    } finally {
      setIsSaving(false);
    }
  };

  const createWork = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!idToken) return;
    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append("title", newWork.title);
      formData.append("description", newWork.description);
      if (newWorkImage) formData.append("image", newWorkImage);
      const response = await fetch(`${API_BASE_URL}/works`, {
        method: "POST",
        headers: authHeaders(),
        body: formData,
      });
      if (!response.ok) throw new Error(await getErrorMessage(response, "実績を追加できませんでした。"));
      const work = await response.json();
      setWorks((current) => [work, ...current]);
      setNewWork({ title: "", description: "" });
      setNewWorkImage(null);
      setStatus("実績を追加しました。");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "実績を追加できませんでした。");
    } finally {
      setIsSaving(false);
    }
  };

  const updateWork = async (work: WorkItem) => {
    const response = await fetch(`${API_BASE_URL}/works/${work.id}`, {
      method: "PUT",
      headers: { ...authHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ title: work.title, description: work.description ?? "" }),
    });
    if (!response.ok) throw new Error(await getErrorMessage(response, "実績を更新できませんでした。"));
    setStatus("実績を更新しました。");
  };

  const updateWorkImage = async (workId: number, file: File | undefined) => {
    if (!file || !idToken) return;
    const formData = new FormData();
    formData.append("image", file);
    const response = await fetch(`${API_BASE_URL}/works/${workId}/image`, {
      method: "PUT",
      headers: authHeaders(),
      body: formData,
    });
    if (!response.ok) {
      setStatus(await getErrorMessage(response, "実績画像を更新できませんでした。"));
      return;
    }
    setWorks((current) => current.map((work) => work.id === workId ? { ...work, has_image: true } : work));
    setStatus("実績画像を更新しました。");
  };

  const deleteWork = async (workId: number) => {
    if (!window.confirm("この実績を削除しますか？")) return;
    const response = await fetch(`${API_BASE_URL}/works/${workId}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (!response.ok) {
      setStatus(await getErrorMessage(response, "実績を削除できませんでした。"));
      return;
    }
    setWorks((current) => current.filter((work) => work.id !== workId));
    setStatus("実績を削除しました。");
  };

  const createSkill = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!idToken) return;
    const query = new URLSearchParams(newSkill);
    const response = await fetch(`${API_BASE_URL}/skills?${query}`, {
      method: "POST",
      headers: authHeaders(),
    });
    if (!response.ok) {
      setStatus(await getErrorMessage(response, "スキルを追加できませんでした。"));
      return;
    }
    const skill = await response.json();
    setSkills((current) => [...current, skill]);
    setNewSkill({ name: "", category: "" });
    setStatus("スキルを追加しました。");
  };

  const updateSkill = async (skill: SkillItem) => {
    const response = await fetch(`${API_BASE_URL}/skills/${skill.id}`, {
      method: "PUT",
      headers: { ...authHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ name: skill.name, category: skill.category ?? "" }),
    });
    if (!response.ok) throw new Error(await getErrorMessage(response, "スキルを更新できませんでした。"));
    setStatus("スキルを更新しました。");
  };

  const deleteSkill = async (skillId: number) => {
    if (!window.confirm("このスキルを削除しますか？")) return;
    const response = await fetch(`${API_BASE_URL}/skills/${skillId}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (!response.ok) {
      setStatus(await getErrorMessage(response, "スキルを削除できませんでした。"));
      return;
    }
    setSkills((current) => current.filter((skill) => skill.id !== skillId));
    setStatus("スキルを削除しました。");
  };

  return (
    <main className="min-h-screen bg-[#f7f5f2] px-4 py-10 text-[#59483f] md:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">ログイン中</p>
            <p className="font-medium">{email}</p>
            <h1 className="mt-3 text-3xl font-semibold">ポートフォリオ管理</h1>
          </div>
          <button onClick={handleLogout} className="rounded-full bg-[#d9a99a] px-6 py-3 text-white">
            ログアウト
          </button>
        </header>

        <p role="status" className="rounded-xl bg-white p-4 text-sm">{status}</p>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">プロフィール</h2>
          <form onSubmit={saveProfile} className="space-y-4">
            <label className="block text-sm">名前
              <input required value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="mt-1 w-full rounded-lg border p-3" />
            </label>
            <label className="block text-sm">肩書き
              <input value={profile.title} onChange={(e) => setProfile({ ...profile, title: e.target.value })} className="mt-1 w-full rounded-lg border p-3" />
            </label>
            <label className="block text-sm">自己紹介
              <textarea rows={5} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} className="mt-1 w-full rounded-lg border p-3" />
            </label>
            <label className="block text-sm">管理者専用メールアドレス
              <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="mt-1 w-full rounded-lg border p-3" />
            </label>
            <label className="block text-sm">プロフィール画像（5MB以下）
              <input type="file" accept="image/*" onChange={(e) => setProfileImage(e.target.files?.[0] ?? null)} className="mt-1 block w-full text-sm" />
            </label>
            {hasProfileImage && <img src={`${API_BASE_URL}/profile/image`} alt="現在のプロフィール画像" className="h-28 w-28 rounded-full object-cover" />}
            <button disabled={isSaving} className="rounded-full bg-[#49676a] px-6 py-3 text-white disabled:opacity-50">
              {profileExists ? "プロフィールを更新" : "プロフィールを登録"}
            </button>
          </form>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">実績</h2>
          <form onSubmit={createWork} className="mb-8 grid gap-3 border-b pb-6">
            <input required placeholder="実績タイトル" value={newWork.title} onChange={(e) => setNewWork({ ...newWork, title: e.target.value })} className="rounded-lg border p-3" />
            <textarea placeholder="説明" value={newWork.description} onChange={(e) => setNewWork({ ...newWork, description: e.target.value })} className="rounded-lg border p-3" />
            <input type="file" accept="image/*" onChange={(e) => setNewWorkImage(e.target.files?.[0] ?? null)} className="text-sm" />
            <button disabled={isSaving} className="w-fit rounded-full bg-[#49676a] px-6 py-3 text-white disabled:opacity-50">実績を追加</button>
          </form>
          <div className="space-y-5">
            {works.map((work) => (
              <article key={work.id} className="grid gap-3 border-b pb-5 md:grid-cols-[1fr_auto]">
                <div className="space-y-3">
                  <input value={work.title} onChange={(e) => setWorks((items) => items.map((item) => item.id === work.id ? { ...item, title: e.target.value } : item))} className="w-full rounded-lg border p-3" />
                  <textarea value={work.description ?? ""} onChange={(e) => setWorks((items) => items.map((item) => item.id === work.id ? { ...item, description: e.target.value } : item))} className="w-full rounded-lg border p-3" />
                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={() => void updateWork(work).catch((error: unknown) => setStatus(error instanceof Error ? error.message : "保存に失敗しました。"))} className="rounded-full border px-4 py-2">内容を保存</button>
                    <label className="cursor-pointer rounded-full border px-4 py-2">画像を変更
                      <input type="file" accept="image/*" className="sr-only" onChange={(e) => void updateWorkImage(work.id, e.target.files?.[0])} />
                    </label>
                    <button type="button" onClick={() => void deleteWork(work.id)} className="rounded-full border border-red-300 px-4 py-2 text-red-700">削除</button>
                  </div>
                </div>
                {work.has_image && <img src={`${API_BASE_URL}/works/${work.id}/image`} alt={work.title} className="h-28 w-40 rounded-lg object-cover" />}
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">スキル</h2>
          <form onSubmit={createSkill} className="mb-6 flex flex-wrap gap-3 border-b pb-6">
            <input required placeholder="スキル名" value={newSkill.name} onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })} className="rounded-lg border p-3" />
            <input placeholder="カテゴリ" value={newSkill.category} onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })} className="rounded-lg border p-3" />
            <button className="rounded-full bg-[#49676a] px-6 py-3 text-white">スキルを追加</button>
          </form>
          <div className="space-y-3">
            {skills.map((skill) => (
              <div key={skill.id} className="flex flex-wrap gap-3">
                <input value={skill.name} onChange={(e) => setSkills((items) => items.map((item) => item.id === skill.id ? { ...item, name: e.target.value } : item))} className="rounded-lg border p-3" />
                <input value={skill.category ?? ""} onChange={(e) => setSkills((items) => items.map((item) => item.id === skill.id ? { ...item, category: e.target.value } : item))} className="rounded-lg border p-3" />
                <button type="button" onClick={() => void updateSkill(skill).catch((error: unknown) => setStatus(error instanceof Error ? error.message : "保存に失敗しました。"))} className="rounded-full border px-4 py-2">保存</button>
                <button type="button" onClick={() => void deleteSkill(skill.id)} className="rounded-full border border-red-300 px-4 py-2 text-red-700">削除</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
