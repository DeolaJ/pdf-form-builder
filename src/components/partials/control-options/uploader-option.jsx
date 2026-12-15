/* eslint-disable max-lines-per-function */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { FiUpload } from 'react-icons/fi';
import Button from '../button';

const UploaderWrapper = styled.div`

  .file-upload-input {
    width: 0.1px;
    height: 0.1px;
    opacity: 0;
    overflow: hidden;
    position: absolute;
    z-index: -1;
  }

  .upload-label {
    margin-bottom: 0;
    color: #1A3AAB;
    padding: 9px 20px;
    background: #EFF3FF;
    border-radius: 2px;
    border: none;
    text-transform: capitalize;
    cursor: pointer;
    font-weight: 500;
    display: inline-block;
    font-size: 12px;
    line-height: 15px;
    display: inline-flex;
    align-items: center;

    img {
      width: 1rem;
    }

    span {
      margin-left: .375rem;
    }
  }

  > button {
    font-size: 12px;
    color: #252525;
  }
`;

const FileTitle = styled.p`
  font-size: .75rem;
  color: #3E4347;
  margin: 0;
  margin-bottom: 1.25rem;
`;

const UploadButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const UploaderOption = ({
  controlValue, controlProp, setControlOption, index = uploaderOptionDefaultProps.index,
  isTableProp = uploaderOptionDefaultProps.isTableProp,
  tablePropIndex = uploaderOptionDefaultProps.tablePropIndex,
  isPropInArray = uploaderOptionDefaultProps.isPropInArray,
}) => {
  const [filename, setFilename] = useState('');

  const handleFiles = (file) => {
    const reader = new FileReader(file);
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      if (isTableProp && isPropInArray) {
        setControlOption(controlProp, reader.result, index, isTableProp, tablePropIndex);
      }
      if (isTableProp && !isPropInArray) {
        setControlOption(controlProp, reader.result, '', isTableProp, tablePropIndex);
      }
      if (!isTableProp) {
        setControlOption(controlProp, reader.result, index);
      }
      setFilename(file.name);
    };
  };

  const uploadId = `${controlProp}-${Math.random() * 10}`;

  const removeImage = () => {
    if (isTableProp && isPropInArray) {
      setControlOption(controlProp, '', index, isTableProp, tablePropIndex);
    }
    if (isTableProp && !isPropInArray) {
      setControlOption(controlProp, '', '', isTableProp, tablePropIndex);
    }
    if (!isTableProp) {
      setControlOption(controlProp, '', index);
    }
    setFilename('');
  };

  return (
    <UploaderWrapper className="upload-option">
      {
        ((filename.length > 0) || (controlValue)) && (
          <FileTitle>
            {filename || 'Untitled Active Image...'}
          </FileTitle>
        )
      }
      <UploadButtons>
        <div>
          <input
            type="file"
            id={uploadId}
            className="file-upload-input"
            accept="image/*"
            onChange={(e) => handleFiles(e.target.files[0])}
          />
          <label
            htmlFor={uploadId}
            aria-label="Click to select image"
            disabled={controlValue}
            className="upload-label"
          >
            {
              controlValue.length === 0
                ? (
                  <>
                    <FiUpload size={16} />
                    <span>
                      {' Add Image'}
                    </span>
                  </>
                ) : 'Change Image'
            }
          </label>
        </div>
        {
          controlValue.length !== 0 && (
            <Button
              type="secondary"
              text="Clear Image"
              className="clear-image"
              onClick={removeImage}
            />
          )
        }
      </UploadButtons>
    </UploaderWrapper>
  );
};

const uploaderOptionDefaultProps = {
  index: '',
  isTableProp: false,
  isPropInArray: false,
  tablePropIndex: -1,
};

UploaderOption.propTypes = {
  controlProp: PropTypes.string.isRequired,
  controlValue: PropTypes.oneOfType(
    [PropTypes.string, PropTypes.number, PropTypes.bool],
  ).isRequired,
  setControlOption: PropTypes.func.isRequired,
  index: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  isTableProp: PropTypes.bool,
  tablePropIndex: PropTypes.number,
  isPropInArray: PropTypes.bool,
};

export default UploaderOption;
