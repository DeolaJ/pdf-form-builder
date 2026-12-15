import React from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { elements, createControlForType } from '../../lib/element-lib';

const ElementButton = styled.button`
  background: rgba(230, 230, 230, .2);
  border-radius: 100px;
  font-weight: normal;
  font-size: 9px;
  line-height: 11px;
  padding: 4px 15px;
  color: #959393;
  margin-bottom: .75rem;
  margin-right: .95rem;
  border: none;
`;

const QuickAddWrapper = styled.div`
  margin-top: 2.325rem;
  border: 1px dashed #A4A3A3;
  border-radius: 3px;
  position: relative;
  padding: 1.625rem 9% .7rem;
  display: flex;
  align-content: space-between;
  flex-wrap: wrap;
  justify-content: flex-start;
`;

const AddIcon = styled.div`
  position: absolute;
  left: 0;
  z-index: 1;
  top: 0;
  transform: translate(-50%, -50%);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: white;
  font-weight: bold;
  font-size: 27px;
  line-height: 34px;
  color: #A4A3A3;
`;

const QuickFieldAdd = ({
  doProcessNewControl, identifiers,
}) => {
  const elementsArray = Object.keys(elements);
  const createClickedNewElement = (element) => {
    const control = createControlForType(element);
    doProcessNewControl(control, identifiers, {}, true, true);
  };

  return (
    <QuickAddWrapper>
      {
        elementsArray.map((element) => (
          <React.Fragment key={element}>
            <ElementButton
              onClick={() => createClickedNewElement(element)}
            >
              {elements[element].props.title}
            </ElementButton>
          </React.Fragment>
        ))
      }
      <AddIcon>
        +
      </AddIcon>
    </QuickAddWrapper>
  );
};

QuickFieldAdd.propTypes = {
  identifiers: PropTypes.objectOf(PropTypes.bool).isRequired,
  doProcessNewControl: PropTypes.func.isRequired,
};

export default QuickFieldAdd;
