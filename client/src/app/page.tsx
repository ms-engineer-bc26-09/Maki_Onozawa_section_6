"use client";

import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { API_BASE_URL } from "@/lib/api";
import PortfolioChat from "./PortfolioChat";

type Work = {
  id: number;
  title: string;
  description: string | null;
  image_content_type: string | null;
  has_image: boolean;
};

export default function Home() {

  const [profile, setProfile] = useState<{
    name: string;
    title: string;
    bio: string;
    has_image: boolean;
  } | null>(null);


const [works, setWorks] = useState<Work[]>([]);
const [isProfileFlipped, setIsProfileFlipped] = useState(false);
const [skills, setSkills] = useState<{ id: number; name: string; category: string | null }[]>([]);


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/profile`
        );

        if (!response.ok) {
          throw new Error("プロフィールの取得に失敗しました");
        }

        const data = await response.json();
        setProfile(data);
      } catch (error) {
        console.error("Profile API Error:", error);
      }
    };

    fetchProfile();
  }, []);


useEffect(() => {
  const fetchWorks = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/works`
      );

      if (!response.ok) {
        throw new Error("作品一覧の取得に失敗しました");
      }

      const data: Work[] = await response.json();
      setWorks(data);

    } catch (error) {
      console.error("Works API Error:", error);
    }
  };

  fetchWorks();
}, []);



useEffect(() => {
  const fetchSkills = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/skills`);
      if (!response.ok) throw new Error("スキル一覧の取得に失敗しました");
      setSkills(await response.json());
    } catch (error) {
      console.error("Skills API Error:", error);
    }
  };
  fetchSkills();
}, []);

   const [isContactOpen, setIsContactOpen] = useState(false);
   const [isSent, setIsSent] = useState(false);
   const [isSending, setIsSending] = useState(false);

 return (
    <main className="min-h-screen bg-[#faf7f1] text-[#49676a]">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#faf7f1]/95 backdrop-blur border-b border-[#eadfd5]">
        <nav className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">
          <a href="#" className="text-2xl tracking-[0.25em] font-serif">
            PORTFOLIO
          </a>
          <div className="flex gap-7 text-sm">
            <a href="#about">About</a>
            <a href="#works">Works</a>
            <a href="#skills">Skills</a>
            <button
  type="button"
  onClick={() => setIsContactOpen(true)}
  className="cursor-pointer"
>
  Contact
</button>

          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 pt-10 pb-20">
        <div className="grid md:grid-cols-5 gap-2 overflow-hidden rounded-3xl">

          <div
  className="md:col-span-3 min-h-[570px] bg-cover bg-center relative flex items-end"
>
  
<div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage: 'url("/my-photo.png")',
    filter: "brightness(1.30) saturate(1.25) contrast(1.08) sepia(0.03)"
  }}
/>

          
            <div className="absolute inset-0 bg-gradient-to-t from-[#253f40]/60 to-transparent" />
            <div className="absolute inset-y-0 right-0 flex w-[90%] flex-col justify-center items-end pr-6 text-right text-white">
              <p className="tracking-[0.35em] text-xs mb-5">
                WELCOME TO MY WORLD
              </p>
              <h1 className="font-serif text-5xl md:text-7xl mb-5">
                My Portfolio
              </h1>
              <p className="text-lg">
                Creating with care, growing with passion.
              </p>
              <p className="mt-3 text-sm">
                海のように穏やかに、ひとつひとつ丁寧に。
              </p>
              <a href="#about" className="inline-block mt-8 px-8 py-3 rounded-full border border-white text-sm tracking-widest hover:bg-white hover:text-[#49676a] transition">
                DISCOVER MORE
              </a>
            </div>
          </div>

          <div className="md:col-span-2 grid grid-rows-2 gap-2">
            <div
              className="min-h-[280px] bg-cover bg-center"
              style={{
                backgroundImage: 'url("/portfolio-top.png")',
                backgroundSize: "cover",
                backgroundPosition: "center",
                
}}
            />
            <div
              className="min-h-[280px] bg-cover bg-center relative flex items-center justify-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1723131208076-c92b4974b476?auto=format&fit=crop&w=1000&q=85)"
              }}
            >
              <div className="bg-[#faf7f1]/85 p-8 m-6 text-center rounded-xl">
                <p className="text-xs tracking-[0.3em] text-[#bd8d83]">
                  SEASIDE ELEGANCE
                </p>
                <p className="font-serif text-2xl mt-3">
                  Let us be elegant
                </p>
                <p className="text-sm mt-3">
                  A little beauty in everyday life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-xs tracking-[0.4em] text-[#D99A8B]">
            ABOUT ME
          </p>
          <h2 className="mt-3 mb-14 text-center font-serif text-4xl text-[#285B63]">
            Profile
          </h2>

          <div className="[perspective:1400px]">
            <div className={`relative rounded-[2rem] transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none md:min-h-[400px] ${isProfileFlipped ? "[transform:rotateY(180deg)]" : ""}`}>
              <button
                type="button"
                onClick={() => setIsProfileFlipped(true)}
                aria-label="カードをめくってWorksを見る"
                aria-pressed={isProfileFlipped}
                aria-hidden={isProfileFlipped}
                tabIndex={isProfileFlipped ? -1 : 0}
                className="relative block w-full min-h-[520px] overflow-hidden rounded-[2rem] border border-[#c9e0dc] bg-gradient-to-br from-white via-[#f5fbfa] to-[#e8f4f1] p-6 text-left shadow-[0_20px_50px_rgba(40,91,99,0.08)] [backface-visibility:hidden] md:min-h-[400px] md:p-12"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1440 160"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-25 md:h-32"
                >
                  <path fill="#b9ded8" d="M0 78C180 40 300 112 490 86S790 28 980 75s300 54 460 6v79H0z" />
                  <path fill="#8fc6be" d="M0 108c170-36 310 20 500 4s290-47 470-8 310 56 470 12v50H0z" />
                </svg>

                <div className="relative z-10 grid h-full items-center gap-9 md:grid-cols-[240px_minmax(0,1fr)] md:gap-14">
                  <div
                    className="mx-auto h-52 w-52 shrink-0 rounded-full border-[8px] border-white bg-cover bg-center shadow-xl ring-1 ring-[#eadfd5]"
                    style={{
                      backgroundImage: profile?.has_image
                        ? 'url("' + API_BASE_URL + '/profile/image")'
                        : 'url("/profile-photo.png")',
                    }}
                  />

                  <div className="text-center md:text-left">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#e4f1ef] px-4 py-2 text-xs font-medium tracking-[0.16em] text-[#3f7775]">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#5b9d97]" />
                      <span>{profile?.title ?? "Web Engineer"}</span>
                    </div>

                    <h3 className="mt-6 font-serif text-3xl leading-tight text-[#285B63] md:text-4xl">
                      <span className="block text-base tracking-[0.12em] text-[#bd8d83] md:text-lg">
                        Hello,
                      </span>
                      <span className="mt-2 block">
                        I&apos;m {profile?.name ?? "a Web Developer"}.
                      </span>
                    </h3>

                    <div className="mt-7 border-t border-[#c9e0dc] pt-5">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-[#4f8f8a]">
                        CURRENTLY LEARNING
                      </p>
                      <p className="mt-2 max-w-xl text-sm leading-8 text-[#718487]">
                        {profile?.bio ?? "PythonとTypeScriptを学びながら、Webエンジニアとして成長しています。"}
                      </p>
                    </div>
                  </div>
                </div>

                <span className="absolute bottom-4 right-6 z-10 text-xs font-medium tracking-wide text-[#3f7775]">
                  タップしてWorksを見る ↗
                </span>
              </button>

              <div aria-hidden={!isProfileFlipped} className="absolute inset-0 flex w-full flex-col overflow-hidden rounded-[2rem] border border-[#d8c8bc] bg-gradient-to-br from-[#fffdfa] via-[#f8f1eb] to-[#e8f4f1] p-6 text-left shadow-[0_20px_50px_rgba(40,91,99,0.1)] [transform:rotateY(180deg)] [backface-visibility:hidden] md:p-8">
                <div className="mb-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#bd8d83]">MY CREATIONS</p>
                    <span className="mt-1 block font-serif text-3xl text-[#285B63]">Works</span>
                  </div>
                  <button type="button" onClick={() => setIsProfileFlipped(false)} tabIndex={isProfileFlipped ? 0 : -1} className="pb-1 text-xs text-[#3f7775] underline underline-offset-4">プロフィールに戻る ↻</button>
                </div>

                {works.length > 0 ? (
                  <div className="grid flex-1 grid-cols-2 gap-3">
                    {works.slice(0, 2).map((work, index) => (
                      <div key={work.id} className="min-w-0 overflow-hidden rounded-2xl border border-white/80 bg-white/80 p-2 shadow-sm md:p-3">
                        <div className="h-24 overflow-hidden rounded-xl bg-[#e8f4f1] md:h-32">
                          <img
                            src={work.has_image ? `${API_BASE_URL}/works/${work.id}/image` : index === 0 ? "/works-shell-beach.png" : "/my-projects-beach.png"}
                            alt={work.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-2 line-clamp-1 font-serif text-sm text-[#285B63] md:text-base">{work.title}</p>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#718487]">{work.description || "作品の詳細はWorksセクションをご覧ください。"}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-1 items-center justify-center rounded-2xl bg-white/70 px-5 text-center text-sm text-[#718487]">
                    現在、掲載中の作品はありません。
                  </div>
                )}

                <a href="#works" tabIndex={isProfileFlipped ? 0 : -1} className="mt-4 self-end text-xs font-medium text-[#3f7775] underline decoration-[#8fc6be] underline-offset-4">
                  作品一覧へ ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Works */}
      <section id="works" className="relative isolate overflow-hidden bg-[#f2e9e1] px-6 py-24">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full md:h-24"
        >
          <path fill="#faf7f1" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80 L1440 0 H0 Z" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.38" strokeWidth="12" strokeLinecap="round" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.88" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 9" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#8fc6be" strokeOpacity="0.3" strokeWidth="2" d="M0 34 C70 38 120 44 220 40 S390 49 500 60 S650 78 760 68 S900 59 1010 72 S1210 89 1320 82 S1400 78 1440 80" />
        </svg>
        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="text-center text-xs tracking-[0.4em] text-[#bd8d83]">
            MY CREATIONS
          </p>

          <h2 className="text-center text-4xl font-serif mt-3 mb-5">
            Works
          </h2>

          <p className="text-center text-sm mb-14">
            これまでの制作実績をご紹介します。
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Portfolio Website */}
            
<div className="grid md:grid-cols-2 gap-8">
  {works.length > 0 ? (
    works.map((work, index) => (
      <div
        key={work.id}
        className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-lg transition"
      >
        
<div className="h-56 rounded-2xl overflow-hidden bg-cover bg-center">
  {work.has_image ? (
    <img
      src={`${API_BASE_URL}/works/${work.id}/image`}
      alt={work.title}
      className="w-full h-full object-cover"
    />
  ) : (
    <img
      src={
        index === 0
          ? "/works-shell-beach.png"
          : "/my-projects-beach.png"
      }
      alt={work.title}
      className="w-full h-full object-cover"
    />
  )}
</div>

    

        <h3 className="font-serif text-xl text-center mt-6">
          {work.title}
        </h3>

        <p className="text-center text-sm mt-3 text-[#718487]">
          {work.description || "説明はありません"}
        </p>
      </div>
    ))
  ) : (
    <p className="text-center text-[#718487] col-span-2">
      現在、掲載中の作品はありません。
    </p>
  )}
</div>

            </div>

          </div>
        
      </section>


      {/* Skills */}
      <section id="skills" className="relative isolate overflow-hidden bg-[#faf7f1] px-6 py-24">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full md:h-24"
        >
          <path fill="#f2e9e1" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80 L1440 0 H0 Z" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.38" strokeWidth="12" strokeLinecap="round" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.88" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 9" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#8fc6be" strokeOpacity="0.3" strokeWidth="2" d="M0 34 C70 38 120 44 220 40 S390 49 500 60 S650 78 760 68 S900 59 1010 72 S1210 89 1320 82 S1400 78 1440 80" />
        </svg>
        <div className="relative z-10">
        <p className="text-center text-xs tracking-[0.4em] text-[#bd8d83]">
          MY SKILLS
        </p>
        <h2 className="text-center text-4xl font-serif mt-3 mb-12">
          Skills
        </h2>
        <div className="max-w-3xl mx-auto flex flex-wrap justify-center gap-4">
{skills.length > 0
            ? skills.map((skill) => (
                <span key={skill.id} className="px-7 py-4 bg-white border border-[#d3e2dc] rounded-full shadow-sm text-sm">
                  {skill.name}
                </span>
              ))
            : ["HTML", "CSS", "JavaScript", "TypeScript", "Next.js", "Python", "FastAPI", "Git"].map((skill) => (
                <span key={skill} className="px-7 py-4 bg-white border border-[#d3e2dc] rounded-full shadow-sm text-sm">
                  {skill}
                </span>
              ))}
        </div>
        </div>
      </section>

      {/* Contact Modal */}
{isContactOpen && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
    onClick={() => setIsContactOpen(false)}
  >
    <div
      className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-3xl">
          Contact
        </h2>

        <button
          type="button"
          onClick={() => setIsContactOpen(false)}
          className="text-2xl text-gray-500 hover:text-gray-900"
        >
          ×
        </button>
      </div>

      <p className="text-sm mb-6">
        お気軽にお問い合わせください。
      </p>
<form
  className="space-y-5"
  
onSubmit={(e) => {
  e.preventDefault();

  if (isSending) return;

  const form = e.currentTarget;
  setIsSending(true);

  emailjs.sendForm(
    "service_wt1x28e",
    "template_0yfv2pv",
    form,
    {
      publicKey: "syJMpWpGo7oPRmqVY",
    }
  ).then(
    () => {
      setIsSent(true);
      form.reset();
    },
    (error) => {
      console.error("EmailJS送信エラー:", error);
      alert("メール送信に失敗しました。");
    }
  ).finally(() => {
    setIsSending(false);
  });
}}

>
<div>
    <label className="block text-sm mb-2">
            お名前
        </label>
          <input
            type="text"
            name="name"
            placeholder="お名前を入力してください"
            className="w-full rounded-xl border p-3"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            メールアドレス
          </label>
          <input
            type="email"
            name="email"
            placeholder="example@email.com"
            className="w-full rounded-xl border p-3"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            お問い合わせ内容
          </label>
          <textarea
            name="message"
            placeholder="お問い合わせ内容を入力してください"
            rows={5}
            className="w-full rounded-xl border p-3"
            required
          />
        </div>

        
<button
  type="submit"
  disabled={isSending || isSent}
  className="w-full rounded-full bg-[#49676a] py-4 text-white disabled:opacity-50"
>
  {isSending
    ? "送信中..."
    : isSent
      ? "送信しました"
      : "SEND MESSAGE"}
</button>

      </form>
    </div>
  </div>
)}

      <PortfolioChat />
      {/* Footer */}
      <footer className="bg-[#49676a] text-white text-center py-8">
        <p className="font-serif tracking-[0.3em]">PORTFOLIO</p>
        <p className="text-xs mt-3 opacity-70">
          © 2026 My Portfolio
        </p>
      </footer>
{isSent && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50">
    <div className="bg-white rounded-2xl p-8 text-center shadow-xl max-w-sm mx-4">
      <h3 className="text-2xl font-serif mb-4">
        Thank You!
      </h3>
      <p className="text-sm mb-6">
        お問い合わせありがとうございます。
      </p>
      <button
        type="button"
        onClick={() => {
          setIsSent(false);
          setIsContactOpen(false);
        }}
        className="px-8 py-3 rounded-full bg-[#49676a] text-white"
      >
        CLOSE
      </button>
    </div>
  </div>
)}
    </main>
  );
}