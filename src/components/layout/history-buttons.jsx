/* eslint-disable no-restricted-globals */
/* eslint-disable max-lines-per-function */
import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { FiRotateCcw, FiRotateCw } from 'react-icons/fi';
import HorList from '../partials/horizontal-list';
import Button from '../partials/button';

const HistoryButtons = ({
  activeUndo, activeRedo, undoProgress, redoProgress,
}) => {
  useEffect(() => {
    const keyPress = (e) => {
      const evtobj = window.event ? event : e;
      const isMac = navigator.platform.indexOf('Mac') > -1;
      const ctrlKey = !isMac ? evtobj.ctrlKey : evtobj.metaKey;

      if (
        (!isMac && (evtobj.keyCode === 89 && ctrlKey))
        || (evtobj.keyCode === 90 && evtobj.shiftKey && ctrlKey)
      ) {
        if (activeRedo) {
          redoProgress();
        }
      }

      if (evtobj.keyCode === 90 && ctrlKey && !evtobj.shiftKey) {
        if (activeUndo) {
          undoProgress();
        }
      }
    };

    document.addEventListener('keydown', keyPress);

    return () => document.removeEventListener('keydown', keyPress);
  }, [activeUndo, activeRedo]);

  return (
    <HorList>
      <Button
        type="icon"
        text={<FiRotateCcw size={16} />}
        ariaLabel="Undo last action"
        disabled={!activeUndo}
        onClick={() => activeUndo && undoProgress()}
      />
      <Button
        type="icon"
        text={<FiRotateCw size={16} />}
        ariaLabel="Redo last action"
        disabled={!activeRedo}
        onClick={() => activeRedo && redoProgress()}
      />
    </HorList>
  );
};

HistoryButtons.propTypes = {
  activeUndo: PropTypes.bool.isRequired,
  activeRedo: PropTypes.bool.isRequired,
  undoProgress: PropTypes.func.isRequired,
  redoProgress: PropTypes.func.isRequired,
};

export default HistoryButtons;
