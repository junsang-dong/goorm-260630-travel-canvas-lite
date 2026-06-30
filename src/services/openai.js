import OpenAI from 'openai'

function getClient() {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY
  if (!apiKey) throw new Error('VITE_OPENAI_API_KEY 환경 변수가 설정되지 않았습니다.')
  return new OpenAI({ apiKey, dangerouslyAllowBrowser: true })
}

/**
 * AI Agent: 여행 글을 분석해 장소 정보, 이미지 검색어, 해시태그, 요약을 한 번에 반환합니다.
 *
 * @param {string} title - 여행 글 제목
 * @param {string} content - 여행 글 본문
 * @returns {Promise<{
 *   country: string,
 *   city: string,
 *   place: string,
 *   searchKeywords: string[],
 *   hashtags: string[],
 *   summary: string,
 *   shortIntro: string
 * }>}
 */
export async function analyzeStory(title, content) {
  const client = getClient()

  const systemPrompt = `You are a travel journal AI agent.
Your job is to analyze a travel story and extract structured data.
Always respond with valid JSON only — no markdown fences, no explanation.`

  const userPrompt = `Analyze the following travel story and return a JSON object with these fields:
- country: country name in English
- city: city name in English
- place: specific place/landmark in English (can be empty string if unknown)
- searchKeywords: array of 4 Unsplash search keywords in English (e.g. "Kyoto alley", "Japanese temple")
- hashtags: array of 5 hashtags WITHOUT the # symbol (e.g. ["Kyoto", "Japan", "Travel"])
- summary: one-paragraph summary in Korean, under 100 characters
- shortIntro: one-line intro in Korean, under 30 characters

Travel Story:
Title: ${title}
Content: ${content}`

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  })

  const result = JSON.parse(response.choices[0].message.content)
  return result
}
