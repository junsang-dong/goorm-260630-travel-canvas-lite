import { AIAnalysis } from "@/types";

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

function getApiKey(): string {
  const key = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
  if (!key) throw new Error("EXPO_PUBLIC_OPENAI_API_KEY is not set");
  return key;
}

export async function analyzeTravel(
  title: string,
  content: string
): Promise<AIAnalysis> {
  const prompt = `당신은 여행 글 분석 전문가입니다. 아래 여행 글을 분석하여 JSON 형식으로 반환하세요.

여행 제목: ${title}
여행 내용: ${content}

다음 JSON 형식으로만 응답하세요 (다른 텍스트 없이):
{
  "country": "국가명 (영어)",
  "city": "도시명 (영어)",
  "place": "장소명 (영어)",
  "mood": "분위기 (영어 형용사, 예: romantic, adventurous, peaceful)",
  "keywords": ["Unsplash 검색용 키워드 3-5개 (영어)"],
  "hashtags": ["해시태그 10개 (한국어/영어 혼합, # 없이)"],
  "summary": "100자 이내 한국어 요약",
  "searchQuery": "Unsplash 이미지 검색에 적합한 영어 검색어 (2-4단어)"
}`;

  const response = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getApiKey()}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      `OpenAI API error: ${response.status} ${JSON.stringify(error)}`
    );
  }

  const data = await response.json();
  const result = JSON.parse(data.choices[0].message.content) as AIAnalysis;
  return result;
}
