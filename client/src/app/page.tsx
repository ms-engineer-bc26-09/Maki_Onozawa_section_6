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
            <a href="#about" onClick={() => setIsProfileFlipped(false)}>About</a>
            <a href="#works" onClick={() => setIsProfileFlipped(true)}>Works</a>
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
      <section className="relative isolate px-5 pt-10 pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden 2xl:block">
          <img src="/shell-scallop.png" alt="" className="seashell-decoration absolute left-[calc(50%_-_760px)] top-[24%] h-20 w-20 -rotate-12 opacity-35" />
          <img src="/shell-spiral.png" alt="" className="seashell-decoration absolute left-[calc(50%_-_760px)] top-[62%] h-16 w-16 rotate-12 opacity-35" />
          <img src="/shell-conch.png" alt="" className="seashell-decoration absolute right-[calc(50%_-_760px)] top-[34%] h-20 w-20 rotate-6 opacity-30" />
          <img src="/shell-sand-dollar.png" alt="" className="seashell-decoration absolute right-[calc(50%_-_760px)] top-[68%] h-16 w-16 -rotate-6 opacity-30" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl md:grid-cols-5 gap-2 overflow-hidden rounded-3xl">

          <div
  className="md:col-span-3 min-h-[570px] bg-cover bg-center relative flex items-end overflow-hidden"
>
  
<div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage: 'url("/my-photo.png")',
    filter: "brightness(1.12) saturate(1.08) contrast(1.03) sepia(0.04)"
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
              className="hero-ocean-surface soft-seaside-tone min-h-[280px] bg-cover bg-center"
              style={{
                backgroundImage: 'url("/portfolio-top.png")',
                backgroundSize: "cover",
                backgroundPosition: "center",
                
}}
            />
            <div
              className="ocean-glimmer soft-seaside-tone min-h-[280px] bg-cover bg-center relative flex items-center justify-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1723131208076-c92b4974b476?auto=format&fit=crop&w=1000&q=85)"
              }}
            >
              <div className="relative z-10 rounded-2xl border border-white/60 bg-[#faf7f1]/85 p-8 m-6 text-center shadow-[0_16px_40px_rgba(40,91,99,0.14)] backdrop-blur-sm">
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

      {/* Profile / Works flip page */}
      <section id="about" className="[perspective:1600px]">
        <div className={`relative grid [transform-style:preserve-3d] transition-transform duration-700 motion-reduce:transition-none ${isProfileFlipped ? "[transform:rotateY(180deg)]" : ""}`}>
          <button
            type="button"
            onClick={() => setIsProfileFlipped(true)}
            aria-label="プロフィールのページをめくってWorksを見る"
            aria-pressed={isProfileFlipped}
            aria-hidden={isProfileFlipped}
            tabIndex={isProfileFlipped ? -1 : 0}
            className="relative [grid-area:1/1] flex w-full flex-col items-center justify-center overflow-hidden bg-[#faf7f1] px-6 py-24 text-left [backface-visibility:hidden]"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden md:block">
              <img src="/shell-scallop.png" alt="" className="seashell-decoration absolute left-[2%] top-[42%] h-40 w-40 -rotate-12 opacity-35" />
              <img src="/shell-spiral.png" alt="" className="seashell-decoration absolute right-[3%] top-[59%] h-32 w-32 rotate-12 opacity-40" />
              <img src="/shell-conch.png" alt="" className="seashell-decoration absolute bottom-[7%] left-[9%] h-40 w-40 rotate-6 opacity-30" />
              <img src="/shell-spiral.png" alt="" className="seashell-decoration absolute left-[17%] top-[18%] h-24 w-24 -rotate-6 opacity-30" />
              <img src="/shell-sand-dollar.png" alt="" className="seashell-decoration absolute right-[16%] top-[21%] h-24 w-24 rotate-6 opacity-25" />
            </div>
            <div className="relative z-10 mx-auto w-full max-w-5xl">
              <p className="text-center text-xs tracking-[0.4em] text-[#D99A8B]">
                ABOUT ME
              </p>
              <h2 className="mt-3 mb-14 text-center font-serif text-4xl text-[#285B63]">
                Profile
              </h2>

              <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#c9e0dc] bg-gradient-to-br from-white via-[#f5fbfa] to-[#e8f4f1] p-6 shadow-[0_20px_50px_rgba(40,91,99,0.08)] md:p-12">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1440 160"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-25 md:h-32"
                >
                  <path fill="#b9ded8" d="M0 78C180 40 300 112 490 86S790 28 980 75s300 54 460 6v79H0z" />
                  <path fill="#8fc6be" d="M0 108c170-36 310 20 500 4s290-47 470-8 310 56 470 12v50H0z" />
                </svg>

                <div className="relative z-10 grid items-center gap-9 md:grid-cols-[240px_minmax(0,1fr)] md:gap-14">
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
                      <span className="block text-base tracking-[0.12em] text-[#bd8d83] md:text-lg">Hello,</span>
                      <span className="mt-2 block">I&apos;m {profile?.name ?? "a Web Developer"}.</span>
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
                  ページをめくってWorksを見る ↗
                </span>
              </div>
            </div>
          </button>

          <div
            id="works"
            aria-hidden={!isProfileFlipped}
            className="relative isolate [grid-area:1/1] overflow-hidden bg-[#faf7f1] px-6 py-16 [transform:rotateY(180deg)] [backface-visibility:hidden] md:py-24"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            >
              <path fill="#f2e9e1" d="M0 35 C140 -15 210 62 350 42 S540 -18 690 26 S870 70 1015 38 S1210 -8 1340 28 S1400 42 1440 20 L1440 1000 H0 Z" />
              <path fill="none" stroke="#ffffff" strokeOpacity="0.72" strokeWidth="14" className="foam-glow" strokeLinecap="round" d="M0 35 C140 -15 210 62 350 42 S540 -18 690 26 S870 70 1015 38 S1210 -8 1340 28 S1400 42 1440 20" />
              <path fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round" d="M0 35 C140 -15 210 62 350 42 S540 -18 690 26 S870 70 1015 38 S1210 -8 1340 28 S1400 42 1440 20" />
              <path fill="none" stroke="#8fc6be" strokeOpacity="0.4" strokeWidth="2" d="M0 44 C140 -6 210 71 350 51 S540 -9 690 35 S870 79 1015 47 S1210 1 1340 37 S1400 51 1440 29" />
            </svg>

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
              <img src="/shell-sand-dollar.png" alt="" className="seashell-decoration absolute right-[8%] top-[44%] h-40 w-40 -rotate-12 opacity-25" />
              <img src="/shell-scallop.png" alt="" className="seashell-decoration absolute bottom-[9%] right-[28%] h-32 w-32 rotate-6 opacity-20" />
              <img src="/shell-spiral.png" alt="" className="seashell-decoration absolute left-[11%] top-[40%] h-24 w-24 rotate-12 opacity-30" />
              <img src="/shell-conch.png" alt="" className="seashell-decoration absolute bottom-[27%] right-[5%] h-28 w-28 -rotate-6 opacity-25" />
            </div>

            <div className="relative z-10 mx-auto max-w-5xl">
              <p className="text-center text-xs tracking-[0.4em] text-[#bd8d83]">MY CREATIONS</p>
              <h2 className="mt-3 text-center font-serif text-4xl text-[#285B63]">Works</h2>
              <p className="mt-5 mb-14 text-center text-sm text-[#49676a]">これまでの制作実績をご紹介します。</p>

              <div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-3 md:justify-items-start">
                {works.length > 0 ? (
                  works.map((work, index) => (
                    <article key={work.id} className="group w-full max-w-[232px] rounded-[1.6rem] bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                      <div className="mx-auto h-56 w-full overflow-hidden rounded-2xl bg-[#e8f4f1]">
                        <img
                          src={work.has_image ? `${API_BASE_URL}/works/${work.id}/image` : index === 0 ? "/works-shell-beach.png" : "/my-projects-beach.png"}
                          alt={work.title}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="mt-6 font-serif text-xl leading-relaxed text-[#285B63]">{work.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-[#718487]">{work.description || "説明はありません"}</p>
                    </article>
                  ))
                ) : (
                  <p className="text-center text-[#718487] md:col-span-3">現在、掲載中の作品はありません。</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsProfileFlipped(false)}
                aria-label="Profileに戻る"
                tabIndex={isProfileFlipped ? 0 : -1}
                className="absolute right-0 top-0 rounded-full border border-[#c9e0dc] bg-white/80 px-4 py-2 text-xs font-medium text-[#3f7775] shadow-sm transition hover:bg-white"
              >
                Profileに戻る ↻
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Skills */}
      <section id="skills" className="relative isolate overflow-hidden bg-[#faf7f1] px-6 pt-20 pb-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden md:block">
          <img src="/shell-spiral.png" alt="" className="seashell-decoration absolute left-[3%] top-[48%] h-32 w-32 -rotate-12 opacity-28" />
          <img src="/shell-sand-dollar.png" alt="" className="seashell-decoration absolute right-[3%] top-[50%] h-36 w-36 rotate-12 opacity-26" />
          <img src="/shell-scallop.png" alt="" className="seashell-decoration absolute left-[17%] top-[22%] h-24 w-24 rotate-6 opacity-28" />
          <img src="/shell-conch.png" alt="" className="seashell-decoration absolute right-[17%] top-[20%] h-24 w-24 -rotate-6 opacity-28" />
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full md:h-24"
        >
          <path fill="#f2e9e1" d="M0 12 C70 -5 130 20 200 12 S340 -9 430 10 S560 27 680 13 S830 -7 940 12 S1060 26 1180 10 S1360 -8 1440 14 L1440 80 C1360 70 1300 76 1180 78 S1060 86 940 63 S830 48 680 58 S560 70 430 50 S340 38 200 31 S70 28 0 24 Z" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" d="M0 12 C70 -5 130 20 200 12 S340 -9 430 10 S560 27 680 13 S830 -7 940 12 S1060 26 1180 10 S1360 -8 1440 14" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.72" strokeWidth="12" className="foam-glow" strokeLinecap="round" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#ffffff" strokeOpacity="0.88" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 9" className="foam-flow" d="M0 24 C70 28 110 36 200 31 S340 38 430 50 S560 70 680 58 S830 48 940 63 S1060 86 1180 78 S1360 70 1440 80" />
          <path fill="none" stroke="#8fc6be" strokeOpacity="0.3" strokeWidth="2" d="M0 34 C70 38 120 44 220 40 S390 49 500 60 S650 78 760 68 S900 59 1010 72 S1210 89 1320 82 S1400 78 1440 80" />
        </svg>
        <div className="relative z-10 mx-auto max-w-4xl rounded-[2rem] border border-[#c9e0dc] bg-gradient-to-br from-white/90 via-[#f5fbfa]/90 to-[#e8f4f1]/80 px-6 py-8 shadow-[0_18px_45px_rgba(40,91,99,0.07)] md:px-10 md:py-10">
        <p className="text-center text-xs tracking-[0.4em] text-[#bd8d83]">
          MY SKILLS
        </p>
        <h2 className="text-center text-4xl font-serif mt-3 mb-5 text-[#285B63]">
          Skills
        </h2>
        <p className="mb-8 text-center text-sm leading-7 text-[#718487]">
          学んでいることを、少しずつ作品づくりに活かしています。
        </p>
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
{skills.length > 0
            ? skills.map((skill) => (
                <span key={skill.id} className="rounded-full border border-[#c9e0dc] bg-white/90 px-6 py-3.5 text-sm font-medium text-[#3f7775] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#8fc6be] hover:shadow-md">
                  {skill.name}
                </span>
              ))
            : ["HTML", "CSS", "JavaScript", "TypeScript", "Next.js", "Python", "FastAPI", "Git"].map((skill) => (
                <span key={skill} className="rounded-full border border-[#c9e0dc] bg-white/90 px-6 py-3.5 text-sm font-medium text-[#3f7775] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#8fc6be] hover:shadow-md">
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
      <footer className="relative isolate overflow-hidden bg-[#49676a] px-6 pt-16 pb-8 text-center text-white">
        <svg aria-hidden="true" viewBox="0 0 1440 64" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-12 w-full md:h-16">
          <path fill="#faf7f1" d="M0 0 H1440 V30 C1320 42 1240 14 1120 25 S930 43 810 28 S590 18 470 34 S230 44 110 28 S35 24 0 32 Z" />
        </svg>
        <div className="relative z-10">
        <p className="font-serif tracking-[0.3em]">PORTFOLIO</p>
        <p className="text-xs mt-3 opacity-70">
          © 2026 My Portfolio
        </p>
        </div>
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
