import DetailDialog from './DetailDialog';
import './WitfDetail.css';

const APP_URL = 'https://gyeongsik753-design.github.io/my-first-website/';

const INFO = [
  { label: '작업 기간', value: '2026년 7월 20일 – 8월 10일' },
  { label: '담당 역할', value: '기획 · 디자인 · 개발' },
  { label: '사용 툴', value: 'React · MUI · Supabase · Claude' },
  { label: '주요 기능', value: '사진 게시물 · 브랜드 태그 · 좋아요와 댓글 · 1:1 메시지 · 프로필' },
];

const SCREENS = [
  { id: 'ootd', name: 'OOTD', desc: '오늘의 코디를 올리고, 사진 속 옷의 브랜드를 볼 수 있어요.' },
  { id: 'brand', name: '브랜드', desc: '패션 브랜드의 공식 홈페이지로 바로 이동해요.' },
  { id: 'musinsa', name: '무신사', desc: '브랜드별 추천 상품과 할인 정보를 모아 보여줘요.' },
  { id: 'coordi', name: '코디', desc: '참고할 만한 코디를 보고 저장할 수 있어요.' },
];

const WitfDetail = ({ onClose }) => (
  <DetailDialog titleId="witf-title" onClose={onClose}>
    <header className="detail__intro">
      <div>
        <h2 id="witf-title" className="detail__title">
          WITF
          <br />
          패션 커뮤니티 앱
        </h2>
        <p className="detail__lead">
          ‘What Is That Fit?’의 줄임말로, 오늘 입은 옷을 사진으로 공유하고 브랜드와 코디 정보를 함께
          찾아보는 패션 커뮤니티 앱입니다.
        </p>
        <dl className="detail__info">
          {INFO.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        <a className="detail__button witf__link" href={APP_URL} target="_blank" rel="noopener noreferrer">
          앱 열어보기 ↗
        </a>
      </div>
      <img
        className="witf__banner"
        src="/witf/banner.webp"
        width="860"
        height="590"
        alt="WITF 앱의 메인 배너와 카테고리 메뉴"
      />
    </header>

    <section>
      <h3 className="detail__heading">주요 화면</h3>
      <ul className="witf__screens">
        {SCREENS.map((screen) => (
          <li key={screen.id}>
            <img
              src={`/witf/${screen.id}.webp`}
              width="860"
              height="1800"
              alt={`WITF ${screen.name} 화면`}
              loading="lazy"
            />
            <h4>{screen.name}</h4>
            <p>{screen.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  </DetailDialog>
);

export default WitfDetail;
