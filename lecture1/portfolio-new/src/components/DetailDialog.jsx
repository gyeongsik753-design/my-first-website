import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './DetailDialog.css';

/* 프로젝트 상세 화면의 공통 틀. viewer 를 넘기면 그 위에 크게 보기 화면이 겹쳐 열린다 */
const DetailDialog = ({ titleId, onClose, viewer, onCloseViewer, children }) => {
  const closeRef = useRef(null);
  const viewerCloseRef = useRef(null);
  const viewerOpenerRef = useRef(null);
  const viewerOpen = Boolean(viewer);

  // 열려 있는 동안 뒤쪽 페이지의 스크롤과 포커스를 막고, 닫히면 되돌린다
  useEffect(() => {
    const root = document.getElementById('root');
    const html = document.documentElement;
    const opener = document.activeElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    root.inert = true;
    closeRef.current?.focus();
    return () => {
      html.style.overflow = prevOverflow;
      root.inert = false;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (viewerOpen) viewerCloseRef.current?.focus();
    else viewerOpenerRef.current?.focus({ preventScroll: true });
  }, [viewerOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key !== 'Escape') return;
      if (viewerOpen) onCloseViewer();
      else onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewerOpen, onCloseViewer, onClose]);

  // 크게 보기를 연 버튼을 기억해 두었다가, 닫을 때 그 자리로 포커스를 돌려준다
  const rememberOpener = (e) => {
    viewerOpenerRef.current = e.target.closest('button');
  };

  return createPortal(
    <div className="detail" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="detail__scroll" inert={viewerOpen} onClickCapture={rememberOpener}>
        <button type="button" className="detail__close" onClick={onClose} ref={closeRef}>
          닫기 ✕
        </button>
        <div className="detail__inner">{children}</div>
      </div>

      {viewerOpen && (
        <div
          className="detail__viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseViewer();
          }}
        >
          <button
            type="button"
            className="detail__close"
            onClick={onCloseViewer}
            ref={viewerCloseRef}
          >
            목록으로 ✕
          </button>
          {viewer}
        </div>
      )}
    </div>,
    document.body,
  );
};

export default DetailDialog;
