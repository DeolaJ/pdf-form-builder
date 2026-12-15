/* eslint-disable max-lines-per-function */
/* eslint-disable prefer-template */
import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { FiX } from 'react-icons/fi';
import Modal from './modal';
import Button from './button';

const ModalWrapperContainer = styled.div`
  max-width: 1150px;
  width: 94%;
  max-height: 85vh;
  overflow-y: auto;
  position: absolute;
  top: 50%;
  left: 50%;
  padding: ${(props) => (props.padding)};
  background: ${(props) => (props.background)};
  transform: translate(-50%, -50%);
  border-radius: 10px;
  transition: visibility 800ms,
              opacity 800ms;

  &.open {
    visibility: visible;
    opacity: 1;
  }

  @media (max-width: 768px) {
    padding: ${(props) => (props.padding ? ('calc(' + props.padding + ' / 2)') : null)};
  }
`;

const ModalWrapperBody = styled.div`
  position: relative;

  .close-icon {
    position: absolute;
    top: -2rem;
    right: ${(props) => (props.basic ? '0' : '-2rem')};
  }

  @media (max-width: 768px) {

    .close-icon {
      top: -1rem;
      right: ${(props) => (props.basic ? '0' : '-1rem')};
    }
  }
`;

const FocusTrapButton = styled.button`
  position: absolute;
  opacity: 0;
  top: -9999px;
  left: -9999px;
`;

const ModalWrapper = ({
  closeModal,
  children,
  basic = modalWrapperDefaultProps.basic,
  background = modalWrapperDefaultProps.background,
  padding = modalWrapperDefaultProps.padding,
}) => {
  const [open, setOpen] = useState(false);

  const modalRef = useRef(null);
  const lastActiveELement = useRef(null);
  const firstTrapRef = useRef(null);
  const lastTrapRef = useRef(null);

  const closeOuter = useRef((e) => {
    if (e.target === modalRef.current.parentNode) {
      closeModal();
      lastActiveELement.current.focus();
    }
  });

  // Keyboard users
  const trapFocus = useRef((e) => {
    if (e.keyCode === 27) {
      closeModal();
      lastActiveELement.current.focus();
    }
    if ((e.keyCode === 9) && (document.activeElement === lastTrapRef.current)) {
      firstTrapRef.current.focus();
    }
    if (
      (e.shiftKey && e.keyCode === 9)
      && (document.activeElement === firstTrapRef.current)
    ) {
      lastTrapRef.current.focus();
    }
  });

  useEffect(() => {
    const closeOuterFunc = closeOuter.current;
    const trapFocusFunc = trapFocus.current;
    window.addEventListener('click', closeOuterFunc);
    window.addEventListener('keydown', trapFocusFunc);

    setTimeout(() => setOpen(true), 500);
    lastActiveELement.current = document.activeElement;

    firstTrapRef.current.focus();

    return () => {
      window.removeEventListener('click', closeOuterFunc);
      window.removeEventListener('keydown', trapFocusFunc);
    };
  }, []);

  return (
    <Modal>
      <FocusTrapButton ref={firstTrapRef} tabIndex={0} aria-hidden="true" />
      <ModalWrapperContainer
        className={open ? 'open' : null}
        background={background}
        padding={padding}
        ref={modalRef}
        basic={basic}
      >
        <ModalWrapperBody>
          <Button
            type="icon"
            className="close-icon"
            text={<FiX size={16} color={basic ? 'white' : 'black'} />}
            ariaLabel="Close modal"
            onClick={closeModal}
          />
          {children}
        </ModalWrapperBody>
      </ModalWrapperContainer>
      <FocusTrapButton ref={lastTrapRef} tabIndex={0} aria-hidden="true" />
    </Modal>
  );
};

const modalWrapperDefaultProps = {
  background: '',
  padding: '',
  basic: false,
};

ModalWrapper.propTypes = {
  children: PropTypes.node.isRequired,
  closeModal: PropTypes.func.isRequired,
  background: PropTypes.string,
  padding: PropTypes.string,
  basic: PropTypes.bool,
};

export default ModalWrapper;
