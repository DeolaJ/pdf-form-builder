/* eslint-disable max-lines-per-function */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../partials/button';
import HorList from '../partials/horizontal-list';
import HistoryButtons from './history-buttons';
import RestartModal from '../partials/restart-modal';

const TopControls = ({
  activeUndo, activeRedo, undoProgress, redoProgress,
  doRestartPDFEdit, activeRestart,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <HorList direction="left">
        <HistoryButtons
          activeUndo={activeUndo}
          activeRedo={activeRedo}
          undoProgress={undoProgress}
          redoProgress={redoProgress}
        />
        <Button
          text="Restart"
          type="secondary"
          onClick={() => setIsModalOpen(true)}
          disabled={!activeRestart}
        />
      </HorList>
      {
        isModalOpen && (
          <RestartModal
            closeModal={closeModal}
            doRestartPDFEdit={doRestartPDFEdit}
          />
        )
      }
    </>
  );
};

TopControls.propTypes = {
  activeUndo: PropTypes.bool.isRequired,
  activeRedo: PropTypes.bool.isRequired,
  undoProgress: PropTypes.func.isRequired,
  redoProgress: PropTypes.func.isRequired,
  doRestartPDFEdit: PropTypes.func.isRequired,
  activeRestart: PropTypes.bool.isRequired,
};

export default TopControls;
