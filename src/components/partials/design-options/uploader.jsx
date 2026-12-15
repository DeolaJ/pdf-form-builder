/* eslint-disable max-lines-per-function */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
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
    font-size: .75rem;
    color: #252525;
    font-weight: 500;
    padding: .58rem 1rem;
    margin-bottom: 0;
    border: 1px solid #C4C4C4;
    display: inline-block;
    border-radius: 1px;
    margin-bottom: 0;
    text-transform: capitalize;
    cursor: pointer;
    margin-right: 1.3rem;
  }

  > button {
    font-size: 12px;
    color: #252525;
  }

  .clear-image {
    background: rgba(255, 110, 91, 0.1);
    border-radius: 2px;
    border: none;
    color: #FC260A;
    padding: .58rem 1rem;
    font-size: .75rem;
  }
`;

const FileTitle = styled.p`
  font-size: .75rem;
  color: #3E4347;
  margin: 0;
  margin-bottom: 1rem;
`;

const UploadButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Uploader = ({
  designValue, designProp, setOption, old,
}) => {
  const [filename, setFilename] = useState('');

  const handleFiles = (file) => {
    const reader = new FileReader(file);
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setOption(designProp, reader.result, old && 'old');
      setFilename(file.name);
    };
  };

  const uploadId = `${designProp}-${Math.random() * 10}`;

  const removeImage = () => {
    setOption(designProp, '', old && 'old');
    setFilename('');
  };

  return (
    <UploaderWrapper>
      {
        ((filename.length > 0) || (designValue)) && (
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
            disabled={designValue}
            className="upload-label"
          >
            {
              designValue.length === 0
                ? 'Add Image'
                : 'Change Image'
            }
          </label>
        </div>
        {
          designValue.length !== 0 && (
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

Uploader.propTypes = {
  designProp: PropTypes.string.isRequired,
  designValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.bool]).isRequired,
  setOption: PropTypes.func.isRequired,
  old: PropTypes.bool.isRequired,
};

export default Uploader;
