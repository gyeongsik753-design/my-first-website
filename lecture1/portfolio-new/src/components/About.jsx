import { Fragment, useEffect, useMemo, useRef, useState } from 'react';

const PARAGRAPHS = [
  '패션을 좋아하는 마음에서 시작해, 이제는 다양한 스타일을 발견하고 상품이 가진 가치를 사람들에게 전달하는 일에 도전하고 있습니다.',
  '평소 옷과 스타일링에 대한 관심을 바탕으로 패션 SNS를 운영하며 다양한 브랜드와 상품을 소개해 왔습니다. 에이블리와 룩핀 파트너스 활동을 통해 상품 홍보와 판매 과정에 참여하고, 상세페이지 제작과 모델 경험을 쌓으며 상품의 매력을 효과적으로 전달하는 방법을 배웠습니다. 또한 무신사 디깅크루 활동을 통해 변화하는 트렌드와 소비자의 관심을 살피며 패션을 바라보는 시야를 넓혔습니다.',
  '이러한 경험을 바탕으로 단순히 유행을 따라가기보다 고객의 취향과 니즈를 이해하고, 상품만의 매력을 발견해 새로운 가치를 제안하는 사람이 되고 싶습니다. 끊임없이 배우고 도전하는 자세로 저만의 감각과 실행력을 키워가며, 함께 성장하는 패션 MD가 되겠습니다.',
];

const About = () => {
  const textRef = useRef(null);
  const [inView, setInView] = useState(false);

  const paragraphs = useMemo(() => {
    let wordIndex = 0;
    return PARAGRAPHS.map((paragraph) =>
      paragraph.split(' ').map((word) => ({ word, i: wordIndex++ }))
    );
  }, []);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.intersectionRatio >= 0.3);
      },
      { threshold: [0, 0.3] }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about" aria-label="About Me">
      <div ref={textRef} className={`about__text${inView ? ' about__text--in' : ''}`}>
        {paragraphs.map((words, pi) => (
          <p key={pi}>
            {words.map(({ word, i }, wi) => (
              <Fragment key={wi}>
                <span className="about__word" style={{ '--i': i }}>
                  {word}
                </span>
                {wi < words.length - 1 ? ' ' : ''}
              </Fragment>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
};

export default About;
