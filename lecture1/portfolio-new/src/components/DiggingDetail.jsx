import { useCallback, useEffect, useState } from 'react';
import DetailDialog from './DetailDialog';
import { DIGGING_STORIES } from '../data/digging';
import './DiggingDetail.css';

const TOTAL = DIGGING_STORIES.length;

const INFO = [
  { label: '활동', value: '무신사 무진장 디깅크루' },
  { label: '활동 기간', value: '2026년 11월 22일 – 12월 2일 (11일)' },
  { label: '담당 역할', value: '상품 선정 · 디자인 · 문구 작성' },
  { label: '채널', value: '인스타그램 스토리' },
  { label: '사용 툴', value: 'EPIK (에픽) · 인스타그램 스토리' },
  { label: '작업물', value: `스토리 콘텐츠 ${TOTAL}종` },
];

const fullName = (story) => [story.brand, story.name].filter(Boolean).join(' ');

const DiggingDetail = ({ onClose }) => {
  const [index, setIndex] = useState(null);
  const closeViewer = useCallback(() => setIndex(null), []);
  const isOpen = index !== null;
  const story = isOpen ? DIGGING_STORIES[index] : null;

  const move = (step) => setIndex((prev) => (prev + step + TOTAL) % TOTAL);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (step) setIndex((prev) => (prev === null ? prev : (prev + step + TOTAL) % TOTAL));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const viewer = story && (
    <div className="digging__viewer">
      <div className="digging__bar">
        <button type="button" className="detail__button" onClick={() => move(-1)}>
          ← 이전
        </button>
        <p className="digging__current" aria-live="polite">
          {fullName(story)}
          <span>
            {index + 1} / {TOTAL}
          </span>
        </p>
        <button type="button" className="detail__button" onClick={() => move(1)}>
          다음 →
        </button>
      </div>
      <div className="digging__pair" key={story.id}>
        <figure>
          <figcaption>만든 디자인</figcaption>
          <img
            src={`/digging/${story.id}-design.webp`}
            width={story.designWidth}
            height={story.designHeight}
            alt={`${fullName(story)} 디자인`}
          />
        </figure>
        <figure>
          <figcaption>올린 스토리</figcaption>
          <img
            src={`/digging/${story.id}-story.webp`}
            width="900"
            height="1600"
            alt={`${fullName(story)} 인스타그램 스토리`}
          />
        </figure>
      </div>
    </div>
  );

  return (
    <DetailDialog
      titleId="digging-title"
      onClose={onClose}
      viewer={viewer}
      onCloseViewer={closeViewer}
    >
      <header className="detail__intro">
        <div>
          <h2 id="digging-title" className="detail__title">
            MUSINSA
            <br />
            무진장 디깅크루
          </h2>
          <p className="detail__lead">
            무신사 블랙프라이데이 ‘무진장’ 기간에 디깅크루로 활동하며 만든 인스타그램 스토리입니다.
            그날의 디깅 미션에 맞는 상품을 골라 소개 이미지로 디자인하고, 추천 이유와 상품 링크를
            더해 올렸습니다.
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
        <figure className="digging__banner">
          <img
            src="/digging/banner.webp"
            width="1112"
            height="627"
            alt="무신사 무진장 26 Winter Black Friday 배너"
          />
          <figcaption>무신사 무진장 26 Winter Black Friday</figcaption>
        </figure>
      </header>

      <section>
        <h3 className="detail__heading">스토리 {TOTAL}종</h3>
        <p className="detail__hint">누르면 만든 디자인과 실제 올린 스토리를 나란히 볼 수 있어요.</p>
        <ul className="detail__grid">
          {DIGGING_STORIES.map((item, i) => (
            <li key={item.id}>
              <button type="button" className="detail__thumb" onClick={() => setIndex(i)}>
                <img
                  src={`/digging/${item.id}-thumb.webp`}
                  width="450"
                  height="800"
                  alt=""
                  loading="lazy"
                />
                {item.brand && <span className="digging__brand">{item.brand}</span>}
                <span>{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </DetailDialog>
  );
};

export default DiggingDetail;
