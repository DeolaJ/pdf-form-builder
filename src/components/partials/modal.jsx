import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import styled from '@emotion/styled';

const ModalWrapper = styled.div`
  position: fixed;
  background-color: rgba(65, 65, 65, .6);
  z-index: 1005;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100vw;
  overflow: auto;

  > div {
    visibility: hidden;
    opacity: 0;
  }
`;

const Modal = ({ children }) => {
  const elRef = useRef(null);

  if (!elRef.current) {
    const div = document.createElement('div');
    elRef.current = div;
  }

  useEffect(() => {
    const modalRoot = document.getElementById('modal');

    modalRoot.appendChild(elRef.current);
    return () => modalRoot.removeChild(elRef.current);
  }, []);

  return createPortal(<ModalWrapper>{children}</ModalWrapper>, elRef.current);
};

export default Modal;
