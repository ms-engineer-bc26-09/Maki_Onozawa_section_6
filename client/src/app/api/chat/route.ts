import { API_BASE_URL } from "@/lib/api";
import { portfolioGuide } from "@/lib/portfolio-agent";

export const runtime = "nodejs";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "チャットのAI設定がまだ完了していません。" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "送信内容を読み取れませんでした。" }, { status: 400 });
  }

  const rawMessages = isRecord(body) ? body.messages : undefined;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return Response.json({ error: "質問を入力してください。" }, { status: 400 });
  }

  const messages: ChatMessage[] = rawMessages
    .slice(-12)
    .flatMap((item): ChatMessage[] => {
      if (!isRecord(item) || typeof item.content !== "string") return [];
      if (item.role !== "user" && item.role !== "assistant") return [];
      const content = item.content.trim().slice(0, 1200);
      return content ? [{ role: item.role, content }] : [];
    });

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return Response.json({ error: "質問を入力してください。" }, { status: 400 });
  }

  try {
    const [profileResponse, worksResponse, skillsResponse] = await Promise.all([
      fetch(`${API_BASE_URL}/profile`, { cache: "no-store" }),
      fetch(`${API_BASE_URL}/works`, { cache: "no-store" }),
      fetch(`${API_BASE_URL}/skills`, { cache: "no-store" }),
    ]);

    if (!worksResponse.ok || !skillsResponse.ok) {
      throw new Error("Portfolio data could not be loaded.");
    }

    const [profile, works, skills] = await Promise.all([
      profileResponse.ok ? profileResponse.json() : Promise.resolve(null),
      worksResponse.json(),
      skillsResponse.json(),
    ]);

    const portfolioInfo = {
      profile: profile
        ? { name: profile.name, title: profile.title, bio: profile.bio }
        : null,
      works: Array.isArray(works)
        ? works.slice(0, 30).map((work) => ({
            title: work.title,
            description: work.description,
          }))
        : [],
      skills: Array.isArray(skills)
        ? skills.slice(0, 50).map((skill) => ({
            name: skill.name,
            category: skill.category,
          }))
        : [],
    };

    const transcript = messages
      .map((message) => `${message.role === "user" ? "訪問者" : "案内アシスタント"}: ${message.content}`)
      .join("\n");

    const result = await portfolioGuide.generate(
      `次のポートフォリオ情報を根拠に、会話の最後の質問に答えてください。\n\n<portfolio_data>\n${JSON.stringify(portfolioInfo)}\n</portfolio_data>\n\n<conversation>\n${transcript}\n</conversation>`,
    );

    return Response.json({ answer: result.text });
  } catch (error) {
    console.error("Portfolio chat error:", error);
    return Response.json(
      { error: "ただいま回答を作成できません。少し時間をおいて再度お試しください。" },
      { status: 502 },
    );
  }
}
