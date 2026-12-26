import { useCallback, useEffect, useState } from 'react';
import WitfDetail from './WitfDetail';
import LookpinDetail from './LookpinDetail';
import DiggingDetail from './DiggingDetail';
import { LOOKPIN_COVERS } from '../data/lookpin';
import { DIGGING_COVERS } from '../data/digging';
import projectWitf0 from '../assets/project-witf-0.png';
import projectWitf1 from '../assets/project-witf-1.png';
import projectWitf2 from '../assets/project-witf-2.png';
import projectWitf3 from '../assets/project-witf-3.png';

const WITF_SLIDES = [projectWitf0, projectWitf1, projectWitf2, projectWitf3];
const SLIDE_INTERVAL = 2200;
const CARD_TILT_MAX_DEG = 10;

/* 사진이 자동으로 넘어가고, 누르면 상세 화면이 열리는 카드 */
const GalleryCard = ({ title, subtitle, covers, paused, onOpen, onMouseMove, onMouseLeave }) => {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % covers.length);
    }, SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused, covers]);

  return (
    <button
      type="button"
      className="projects__card projects__card--gallery"
      aria-haspopup="dialog"
      onClick={onOpen}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <span className="projects__slideshow">
        {covers.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`projects__slide${i === slide ? ' projects__slide--active' : ''}`}
          />
        ))}
      </span>
      <span className="projects__label">
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </span>
    </button>
  );
};

const Projects = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [witfHovered, setWitfHovered] = useState(false);
  const [openDetail, setOpenDetail] = useState(null);
  const closeDetail = useCallback(() => setOpenDetail(null), []);

  useEffect(() => {
    if (witfHovered) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % WITF_SLIDES.length);
    }, SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [witfHovered]);

  const handleCardMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * CARD_TILT_MAX_DEG * 2;
    const rotateX = (0.5 - py) * CARD_TILT_MAX_DEG * 2;
    el.style.transform = `scale(1.06) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  const handleWitfEnter = () => {
    setActiveSlide(0);
    setWitfHovered(true);
  };

  const handleWitfLeave = (e) => {
    setWitfHovered(false);
    handleCardLeave(e);
  };

  return (
    <section id="projects" className="projects">
      <h2 className="projects__title">PROJECTS</h2>
      <div className="projects__grid">
        <button
          type="button"
          className="projects__card projects__card--witf"
          aria-haspopup="dialog"
          onClick={() => setOpenDetail('witf')}
          onMouseEnter={handleWitfEnter}
          onMouseMove={handleCardMove}
          onMouseLeave={handleWitfLeave}
        >
          <span className="projects__slideshow">
            {WITF_SLIDES.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className={`projects__slide${i === activeSlide ? ' projects__slide--active' : ''}`}
              />
            ))}
          </span>
          <span className="projects__label">
            <strong>WITF</strong>
            <span>패션 커뮤니티 앱</span>
          </span>
        </button>

        <GalleryCard
          title="LOOKPIN"
          subtitle="셀러 상세페이지 13종"
          covers={LOOKPIN_COVERS}
          paused={openDetail !== null}
          onOpen={() => setOpenDetail('lookpin')}
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
        />

        <GalleryCard
          title="MUSINSA"
          subtitle="무진장 디깅크루 스토리 15종"
          covers={DIGGING_COVERS}
          paused={openDetail !== null}
          onOpen={() => setOpenDetail('digging')}
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
        />
      </div>
      {openDetail === 'witf' && <WitfDetail onClose={closeDetail} />}
      {openDetail === 'lookpin' && <LookpinDetail onClose={closeDetail} />}
      {openDetail === 'digging' && <DiggingDetail onClose={closeDetail} />}
    </section>
  );
};

export default Projects;
