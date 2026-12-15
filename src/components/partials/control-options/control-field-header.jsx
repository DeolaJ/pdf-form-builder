import styled from '@emotion/styled';

const ControlFieldHeader = styled.h3`
  background: #F8F8F8;
  margin: 0;
  font-weight: 500;
  width: calc(100% + 3rem);
  margin-left: -1.5rem;
  line-height: 20px;
  color: #252525;
  margin-bottom: 1.325rem;
  text-transform: capitalize;

  ${(props) => (props.header ? `
    font-size: 1rem;
    margin-top: -1.5rem;
    padding: .875rem 1.5rem;
  ` : `
    padding: .5rem 1.5rem;
    font-size: 1rem;
  `)}
`;

export default ControlFieldHeader;
