import styled from '@emotion/styled';

const FieldActions = styled.div`
  position: absolute;
  right: -2rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;

  button img {
    width: .75rem;
  }

  button + button {
    margin-top: .375rem;
  }
`;

export default FieldActions;
