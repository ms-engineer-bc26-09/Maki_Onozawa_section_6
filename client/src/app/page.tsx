"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Home() {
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
           style={{
  backgroundImage: 'url("/hero-beach.png")',
}}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#253f40]/60 to-transparent" />
            <div className="relative p-10 md:p-14 text-white">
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
                backgroundImage: 'url("/portfolio-top.png")'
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
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-xs tracking-[0.4em] text-[#bd8d83]">
            ABOUT ME
          </p>
          <h2 className="text-center text-4xl font-serif mt-3 mb-16">
            Profile
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div
              className="w-52 h-52 shrink-0 rounded-full bg-cover bg-center border-8 border-white shadow-lg"
             style={{
  backgroundImage: 'url("/portfolio-top.png")'
}}
            />
            <div>
              <h3 className="font-serif text-2xl mb-5">
                Hello, I'm a Web Developer.
              </h3>
              <p className="text-sm leading-8 text-[#718487]">
                はじめまして。私のポートフォリオをご覧いただきありがとうございます。
                現在、Web開発について学びながら、使いやすく美しいWebサイトづくりを目指しています。
                一つひとつの経験を大切にしながら、成長を続けていきたいと思っています。
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Works */}
      <section id="works" className="py-24 px-6 bg-[#f2e9e1]">
        <div className="max-w-5xl mx-auto">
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
            <div className="bg-white rounded-3xl p-7 shadow-sm hover:-translate-y-2 transition">
              <div
                className="h-56 rounded-2xl bg-cover bg-center"
                style={{
                  backgroundImage: 'url("/works-shell-beach.png")'
                }}
              />

              <h3 className="font-serif text-xl text-center mt-6">
                Portfolio Website
              </h3>

              <p className="text-center text-sm mt-3 text-[#718487]">
                自己紹介・制作実績を紹介するWebサイト
              </p>
            </div>

            {/* My Projects */}
            <div className="bg-white rounded-3xl p-7 shadow-sm hover:-translate-y-2 transition">
              <div
                className="h-56 rounded-2xl bg-cover bg-center"
                style={{
                  backgroundImage: 'url("/my-projects-beach.png")'
                    
                }}
              />

              <h3 className="font-serif text-xl text-center mt-6">
                My Projects
              </h3>

              <p className="text-center text-sm mt-3 text-[#718487]">
                今後の制作物を掲載する予定です
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Skills */}
      <section id="skills" className="py-24 px-6">
        <p className="text-center text-xs tracking-[0.4em] text-[#bd8d83]">
          MY SKILLS
        </p>
        <h2 className="text-center text-4xl font-serif mt-3 mb-12">
          Skills
        </h2>
        <div className="max-w-3xl mx-auto flex flex-wrap justify-center gap-4">
          {["HTML", "CSS", "JavaScript", "TypeScript", "Next.js", "Python", "FastAPI", "Git"].map((skill) => (
            <span key={skill} className="px-7 py-4 bg-white border border-[#d3e2dc] rounded-full shadow-sm text-sm">
              {skill}
            </span>
          ))}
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
