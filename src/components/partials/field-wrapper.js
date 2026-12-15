import styled from '@emotion/styled';

const FieldWrapper = styled.div`
  position: relative;
  background: white;

  ${(props) => (props.isDragging && `
    padding: .5rem 1rem;
    box-sizing: content-box;
  `)};

  ${(props) => (props.draggingOver && props.draggingOver.includes('add-row') ? `
    max-width: 27%;
  ` : null)};
`;

export default FieldWrapper;
