// 이미지는 public/digging/<id>-design.webp(만든 디자인), -story.webp(올린 스토리), -thumb.webp(목록용)
export const DIGGING_STORIES = [
  { id: 'aakam-cap', brand: '아캄', name: '데님 트러커 캡', designWidth: 900, designHeight: 1200 },
  { id: 'wkndrs-denim', brand: '위캔더스', name: '스켈레톤 와이드 로우 데님 팬츠', designWidth: 900, designHeight: 1199 },
  { id: 'opus-long-sleeve', brand: '오퍼스 0012', name: '레인 패치 롱 슬리브', designWidth: 900, designHeight: 1200 },
  { id: 'n4nd-cap', brand: '낫포너드', name: '로고 아플리케 볼캡', designWidth: 900, designHeight: 1600 },
  { id: 'lan-archive-denim', brand: '랜 아카이브', name: '생지 데님 팬츠', designWidth: 900, designHeight: 1125 },
  { id: 'milo-archive-padding', brand: '밀로 아카이브', name: '베타 다운 패딩', designWidth: 900, designHeight: 1200 },
  { id: 'musinsa-standard-coat', brand: '무신사 스탠다드', name: '하프 발마칸 코트', designWidth: 900, designHeight: 1200 },
  { id: 'musinsa-standard-fleece', brand: '무신사 스탠다드', name: '플러피 플리스 집업 재킷', designWidth: 900, designHeight: 1200 },
  { id: 'thanos-belt', brand: '피마다지원', name: '타노스 벨트', designWidth: 900, designHeight: 1350 },
  { id: 'skeleton-carpenter-pants', brand: '스켈리웩', name: '파라슈트 카펜터 코튼 팬츠', designWidth: 900, designHeight: 1202 },
  { id: 'objet-lip-balm', brand: '오브제', name: '무드 체인지 립밤', designWidth: 900, designHeight: 1199 },
  { id: 'bold-chain-necklace', brand: '블레스드 뷸렛', name: '블랙라인 볼드 체인 목걸이', designWidth: 900, designHeight: 1500 },
  { id: 'andy-cargo-pants', brand: '아이돈워너셀', name: '앤디 트윌 벌룬 카고 팬츠', designWidth: 900, designHeight: 1200 },
  { id: 'eyelet-belt', brand: '', name: '메탈 버클 아일렛 벨트', designWidth: 900, designHeight: 1125 },
  { id: 'critic-knit', brand: '크리틱', name: '웜홀 노이즈 니트', designWidth: 900, designHeight: 1125 },
];

export const DIGGING_COVERS = DIGGING_STORIES.slice(0, 4).map(
  (story) => `/digging/${story.id}-story.webp`,
);
