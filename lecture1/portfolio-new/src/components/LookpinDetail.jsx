import { useCallback, useState } from 'react';
import DetailDialog from './DetailDialog';
import { LOOKPIN_PAGES, PAGE_WIDTH, SLICE_HEIGHT } from '../data/lookpin';
import './LookpinDetail.css';

const FEATURED = LOOKPIN_PAGES.filter((page) => page.featured);
const OTHERS = LOOKPIN_PAGES.filter((page) => !page.featured);

const INFO = [
  { label: '작업 기간', value: '2025년 11월 – 2026년 3월 (5개월)' },
  { label: '담당 역할', value: '기획 · 디자인 · 촬영 · 모델' },
  { label: '사용 툴', value: '망고보드' },
  { label: '작업물', value: `의류 상세페이지 ${LOOKPIN_PAGES.length}종` },
];

/* 긴 상세페이지를 조각 이미지로 이어 붙여, 화면에 가까워진 조각만 불러온다 */
const LongPage = ({ page }) => {
  const count = Math.ceil(page.height / SLICE_HEIGHT);
  return Array.from({ length: count }, (_, i) => (
    <img
      key={i}
      className="lookpin__slice"
      src={`/lookpin/${page.id}/${i}.webp`}
      width={PAGE_WIDTH}
      height={Math.min(SLICE_HEIGHT, page.height - i * SLICE_HEIGHT)}
      alt={i === 0 ? `${page.ko} 상세페이지` : ''}
      loading="lazy"
      decoding="async"
    />
  ));
};

/* 마우스가 벗어나면 맨 위로 되돌린다. 터치는 손을 뗄 때마다 발생하므로 제외 */
const handlePhoneLeave = (e) => {
  if (e.pointerType !== 'mouse') return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  e.currentTarget.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
};

const LookpinDetail = ({ onClose }) => {
  const [viewing, setViewing] = useState(null);
  const closeViewer = useCallback(() => setViewing(null), []);

  return (
    <DetailDialog
      titleId="lookpin-title"
      onClose={onClose}
      onCloseViewer={closeViewer}
      viewer={
        viewing && (
          <div className="lookpin__viewer-page">
            <LongPage page={viewing} />
          </div>
        )
      }
    >
      <header className="detail__intro">
        <div>
          <h2 id="lookpin-title" className="detail__title">
            LOOKPIN
            <br />
            셀러 상세페이지
          </h2>
          <p className="detail__lead">
            룩핀 셀러 ‘시기 PICK’으로 판매한 의류의 상세페이지입니다. 상품을 직접 입고
            촬영했고, 기획부터 디자인까지 모두 혼자 진행했습니다.
          </p>
          <dl className="detail__info">
            {INFO.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="lookpin__banner">
          <img
            src="/lookpin/banner.webp"
            width="1080"
            height="880"
            alt="룩핀 앱에 노출된 ‘인플루언서 시기’s Pick 퍼패딩’ 배너"
          />
          <figcaption>룩핀 앱에 노출된 배너</figcaption>
        </figure>
      </header>

      <section>
        <h3 className="detail__heading">대표 작업</h3>
        <p className="detail__hint">화면 안에서 스크롤해 보세요.</p>
        <div className="lookpin__phones">
          {FEATURED.map((page) => (
            <article key={page.id}>
              <div
                className="lookpin__phone"
                tabIndex={0}
                role="region"
                aria-label={`${page.ko} 상세페이지 미리보기`}
                onPointerLeave={handlePhoneLeave}
              >
                <LongPage page={page} />
              </div>
              <h4 className="lookpin__name">{page.ko}</h4>
              <button
                type="button"
                className="detail__button"
                onClick={() => setViewing(page)}
              >
                크게 보기
              </button>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h3 className="detail__heading">다른 상세페이지</h3>
        <ul className="detail__grid">
          {OTHERS.map((page) => (
            <li key={page.id}>
              <button
                type="button"
                className="detail__thumb"
                onClick={() => setViewing(page)}
              >
                <img
                  src={`/lookpin/${page.id}/thumb.webp`}
                  width="480"
                  height="640"
                  alt=""
                  loading="lazy"
                />
                <span>{page.ko}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </DetailDialog>
  );
};

export default LookpinDetail;
