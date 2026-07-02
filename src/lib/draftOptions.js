export const DRAFT_COUNTRIES = [
  { value: 'japan', labels: { en: 'Japan', ko: '일본', ja: '日本' } },
  { value: 'spain', labels: { en: 'Spain', ko: '스페인', ja: 'スペイン' } },
  { value: 'portugal', labels: { en: 'Portugal', ko: '포르투갈', ja: 'ポルトガル' } },
  { value: 'malaysia', labels: { en: 'Malaysia', ko: '말레이시아', ja: 'マレーシア' } },
  { value: 'france', labels: { en: 'France', ko: '프랑스', ja: 'フランス' } },
  { value: 'italy', labels: { en: 'Italy', ko: '이탈리아', ja: 'イタリア' } },
  { value: 'korea', labels: { en: 'Korea', ko: '한국', ja: '韓国' } },
  { value: 'thailand', labels: { en: 'Thailand', ko: '태국', ja: 'タイ' } },
]

export const DRAFT_TIMES = [
  { value: 'morning', labels: { en: 'Morning', ko: '아침', ja: '朝' } },
  { value: 'noon', labels: { en: 'Noon', ko: '정오', ja: '昼' } },
  { value: 'evening', labels: { en: 'Evening', ko: '저녁', ja: '夕方' } },
]

export const DRAFT_SEASONS = [
  { value: 'spring', labels: { en: 'Spring', ko: '봄', ja: '春' } },
  { value: 'summer', labels: { en: 'Summer', ko: '여름', ja: '夏' } },
  { value: 'autumn', labels: { en: 'Autumn', ko: '가을', ja: '秋' } },
  { value: 'winter', labels: { en: 'Winter', ko: '겨울', ja: '冬' } },
]

export const DRAFT_WEATHERS = [
  { value: 'sunny', labels: { en: 'Sunny', ko: '맑음', ja: '晴れ' } },
  { value: 'cloudy', labels: { en: 'Cloudy', ko: '흐림', ja: '曇り' } },
  { value: 'rainy', labels: { en: 'Rainy', ko: '비', ja: '雨' } },
  { value: 'snowy', labels: { en: 'Snowy', ko: '눈', ja: '雪' } },
]

export function getDraftLabel(option, lang) {
  return option.labels[lang] ?? option.labels.en
}
