interface Product {
  image: string
  name: string
  korean: string
  description: string
  price: string
  volume: string
}

export const products: readonly Product[] = [
  {
    image: 'p_tube.jpg',
    name: 'Gentle Seed Cleansing Foam',
    korean: '젠틀 씨드 클렌징 폼',
    description: '율무 씨앗 유래 성분의 부드러운 거품이 노폐물만 덜어내고 촉촉함은 남깁니다.',
    price: '₩ 24,000',
    volume: '150 ml',
  },
  {
    image: 'p_toner.jpg',
    name: 'Yulmu Seed Essential Toner',
    korean: '율무 씨드 에센셜 토너',
    description: '율무 씨앗 추출물이 피부 결을 고르고, 다음 단계를 위한 맑은 바탕을 만듭니다.',
    price: '₩ 32,000',
    volume: '200 ml',
  },
  {
    image: 'p_serum.jpg',
    name: 'Houttuynia Recovery Serum',
    korean: '어성초 리커버리 세럼',
    description: '어성초 잎 추출물이 예민해진 피부를 진정시키고 고요한 회복을 돕습니다.',
    price: '₩ 42,000',
    volume: '30 ml',
  },
  {
    image: 'p_cream.jpg',
    name: 'Seed Repair Cream',
    korean: '씨드 리페어 크림',
    description: '씨앗 오일의 풍부한 영양이 피부 장벽을 감싸 하루의 끝을 편안하게 마무리합니다.',
    price: '₩ 38,000',
    volume: '50 ml',
  },
]
