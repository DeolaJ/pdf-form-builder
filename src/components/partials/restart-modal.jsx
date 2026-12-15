import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import ModalWrapper from './modal-wrapper';
import Button from './button';
import HorList from './horizontal-list';

const RestartModalContent = styled.div`
  max-width: 500px;
  margin: 0 auto;
  text-align: center;

  > div {
    justify-content: center;
  }

  h3 {
    font-size: 1.5rem;
    font-weight: 500;
    line-height: 30px;
    margin-bottom: 1.2rem;
    color: white;
  }

  hr {
    background: rgba(196, 196, 196, 0.5);
    height: .5px;
    border: none;
  }

  .clear-button {
    color: #d20101;
  }

  @media (max-width: 400px) {

    h3 {
      font-size: 1.1rem;
    }
  }
`;

const RestartModal = ({
  closeModal, doRestartPDFEdit,
}) => (
  <ModalWrapper closeModal={closeModal} basic>
    <RestartModalContent>
      <h3>
        Are you sure you want to clear all Field and Design options?
      </h3>
      <hr />
      <HorList spacing={30}>
        <Button
          text="Cancel"
          type="secondary"
          onClick={closeModal}
        />
        <Button
          text="Clear PDF"
          type="primary"
          className="clear-button"
          onClick={() => {
            doRestartPDFEdit();
            closeModal();
          }}
        />
      </HorList>
    </RestartModalContent>
  </ModalWrapper>
);

RestartModal.propTypes = {
  closeModal: PropTypes.func.isRequired,
  doRestartPDFEdit: PropTypes.func.isRequired,
};

export default RestartModal;
