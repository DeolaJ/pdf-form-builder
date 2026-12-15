/* eslint-disable max-lines-per-function */
/* eslint-disable max-lines */
import styled from '@emotion/styled';

const fieldPaddingDefault = '14px 28px';
const fieldBorderDefault = '1px solid #D0CEDC';
const fontSizeDefault = 12;
const formColorDefault = '#252525';

export const PageFieldWrapper = styled.div`
  margin: ${(props) => (props.inRow ? '0 0 1rem' : '0 0 2rem')};
  width: 100%;

  ${(props) => (props.sideLayout && `
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
  `)}

  &.section-header, &.description {
    margin-bottom: 0;
  }

  input {
    cursor: not-allowed;
    pointer-events: none;
  }
`;

export const InputWrapper = styled.input`
  background-color: ${(props) => props.formFieldBackgroundColor};
  border: ${(props) => props.fieldBorder || fieldBorderDefault};
  border-radius: ${(props) => (props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px')};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  padding: ${(props) => props.fieldPadding || fieldPaddingDefault};
  width: ${(props) => (props.flexGrow ? 'initial' : '100%')};
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};
`;

export const LabelWrapper = styled.label`
  color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
  text-transform: ${(props) => (
    props.labelTransform
      ? 'uppercase'
      : null
  )};
  font-weight: 500;
  margin-bottom: 1rem;
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  display: ${(props) => (
    !props.sideLayout
      ? 'block'
      : null
  )};
  ${(props) => (props.sideLayout && `
    margin: 0 14px 0 0;
    justify-content: space-between;
    align-items: flex-start;
    flex-basis: 30%;
  `)}
`;

export const SubtextWrapper = styled.p`
  font-style: italic;
  margin: 0;
  margin-top: .58rem;
  font-size: ${(props) => (props.formFontSize ? `${props.formFontSize}px` : `${fontSizeDefault}px`)};
  color: ${(props) => (props.formColor ? props.formColor : '#A4A3A3')};

  ${(props) => (props.sideLayout && `
    margin-left: .875rem;
    padding-left: 30%;
    flex-basis: 100%;
  `)}
`;

export const LabeledWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: ${(props) => (props.flexGrow ? 'initial' : '100%')};
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};
`;

export const LabeledInputWrapper = styled.input`
  border: ${(props) => props.fieldBorder || fieldBorderDefault};
  border-radius: ${(props) => (props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px')};
  background-color: ${(props) => props.formFieldBackgroundColor};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  padding: ${(props) => props.fieldPadding || fieldPaddingDefault};
  width: 100%;

  ${(props) => (props.left && `
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
    border-left: none;
  `)}

  ${(props) => (props.right && `
    border-bottom-right-radius: 0;
    border-top-right-radius: 0;
    border-right: none;
  `)}

  ${(props) => (props.both && `
    border-radius: 0;
    border-right: none;
    border-left: none;
  `)}
`;

export const LabeledButton = styled.button`
  border: ${(props) => props.fieldBorder || fieldBorderDefault};
  border-radius: ${(props) => (props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px')};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  padding: ${(props) => props.fieldPadding || fieldPaddingDefault};
  font-weight: 500;
  background: #D0CEDC;
  flex: 0 0 auto;
  color: ${() => formColorDefault};

  ${(props) => (props.right && `
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
    border-left: none;
  `)}

  ${(props) => (props.left && `
    border-bottom-right-radius: 0;
    border-top-right-radius: 0;
    border-right: none;
  `)}
`;

export const LongTextInput = styled.textarea`
  width: ${(props) => (props.flexGrow ? 'initial' : '100%')};
  background-color: ${(props) => props.formFieldBackgroundColor};
  border: ${(props) => props.fieldBorder || fieldBorderDefault};
  border-radius: ${(props) => (props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px')};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  padding: ${(props) => props.fieldPadding || fieldPaddingDefault};
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};
  cursor: not-allowed;
  pointer-events: none;
  resize: none;
`;

export const ImageChoiceWrapper = styled.div`
  ${(props) => (props.inline ? `
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
  ` : null)}
`;

export const ImageChoiceOptionWrapper = styled.div`
  margin-left: .5rem;
  flex-grow: 2;

  ${(props) => (props.inline ? `
    flex: 1;
    padding-right: 4px;
    min-width: 30%;
  ` : null)}

  ${(props) => (props.imageSize === 'largeImage' ? `
    img {
      padding-right: 35%;
    }
  ` : null)}

  ${(props) => (props.imageSize === 'mediumImage' ? `
    img {
      padding-right: 50%;
    }
  ` : null)}

  ${(props) => (props.imageSize === 'smallImage' ? `
    img {
      padding-right: 60%;
    }
  ` : null)}

  label {
    margin-bottom: .5rem;
    display: block;
  }

  img {
    width: 100%;
  }
`;

export const ImageChoice = styled.div`
  margin-bottom: 14px;
  display: flex;
  align-items: flex-start;
  
  ${(props) => (props.inline ? `
    flex: 1;
    padding-right: 4px;
    min-width: 30%;
  ` : null)}
`;

export const SmileyChoiceWrapper = styled.label`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};
`;

export const SmileyImage = styled.img`
  width: 30px;
  margin-left: 0;

  + img {
    margin-left: 14px;
  }
`;

export const ScaleWrapper = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.inline ? 'row' : 'column')};
  justify-content: flex-start;
  align-items: flex-end;
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};

  ${(props) => (!props.inline && `

    > * + * {
      margin-top: .6rem;
    }
  `)}
`;

export const ScaleImage = styled.div`

  ${(props) => (!props.inline ? `
    margin-left: 0;
  ` : `
    margin: 0 .6rem;
  `)}
`;

export const ScaleLabel = styled.label`
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize}px` : `${+fontSizeDefault}px`)};
  color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
`;

export const ScaleOptionInput = styled.input`
  border-color: ${(props) => props.formFieldBorderColor};
  background-color: ${(props) => props.formFieldBackgroundColor};

  ${(props) => (!props.inline && `
    display: block;
    margin-left: 0;
  `)}
`;

export const DateRangeWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`;

export const DateLabel = styled.label`
  margin-bottom: .5rem;
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize}px` : `${+fontSizeDefault}px`)};
  display: block;
  color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
`;

export const DateLabelWrapper = styled.div`

  input {
    min-width: 2.75rem;
    padding: .5rem 0;
    width: 100%;
  }
`;

export const DateTypeWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  width: ${(props) => (props.flexGrow ? 'initial' : '100%')};
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};
  flex-basis: ${(props) => (props.flexGrow ? '40%' : null)};
  
  > * + * {
    margin-left: 1rem;
  }
`;

export const DateRangeLabel = styled.div`
  display: flex;
  align-items: flex-start;
  color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};

  &.date-range {
    flex: 0 0 42%;
  }

  + div {
    margin-left: 1.2rem;
  }

  > * + * {
    margin-left: .6rem;
  }
`;

export const DateRangeField = styled.input`
  background-color: ${(props) => props.formFieldBackgroundColor};
  border: ${(props) => props.fieldBorder || fieldBorderDefault};
  border-radius: ${(props) => (props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px')};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  padding: ${(props) => props.fieldPadding || fieldPaddingDefault};
`;

export const SelectOptionWrapper = styled.div`
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};

  ${(props) => (props.inline ? `
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    flex-wrap: wrap;
  ` : null)}
`;

export const SelectOption = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;

  ${(props) => (props.inline ? `
    flex: 1;
    padding-right: 4px;
    min-width: 30%;
    padding: 4px 0;
  ` : `
    + * {
      margin-top: 1rem;
    }
  `)}
`;

export const SelectInput = styled.input`
  border-color: ${(props) => props.formFieldBorderColor};
  background-color: ${(props) => props.formFieldBackgroundColor};
  margin: 0;
  margin-right: .4rem;
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
`;

export const SelectLabel = styled.label`
  color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
`;

export const OtherOptionWrapper = styled.div`
  max-width: 400px;
  margin-top: .5rem;
`;

export const OtherOptionInput = styled.input`
  border-color: ${(props) => props.formFieldBorderColor};
  background-color: ${(props) => props.formFieldBackgroundColor};
  border: ${(props) => props.fieldBorder || fieldBorderDefault};
  border-radius: ${(props) => (props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px')};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize}px` : `${+fontSizeDefault}px`)};
  padding: 6px 20px;
  margin-bottom: .5rem;
`;

export const OtherOptionLabel = styled.label`
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
  margin-right: 1rem;
`;

export const PhoneWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};
`;

export const PhoneButton = styled.button`
  border: ${(props) => props.fieldBorder || fieldBorderDefault};
  border-radius: ${(props) => (props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px')};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  padding: ${(props) => props.fieldPadding || fieldPaddingDefault};
  border-bottom-right-radius: 0;
  border-top-right-radius: 0;
  border-right: none;
  background: #D0CEDC;
  font-weight: 500;
  text-transform: uppercase;
`;

export const PhoneInput = styled.input`
  background-color: ${(props) => props.formFieldBackgroundColor};
  border: ${(props) => props.fieldBorder || fieldBorderDefault};
  border-radius: ${(props) => (props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px')};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 2}px` : `${+fontSizeDefault + 2}px`)};
  padding: ${(props) => props.fieldPadding || fieldPaddingDefault};
  border-bottom-left-radius: 0;
  border-left: none;
  width: 100%;
  border-top-left-radius: 0;
`;

export const SectionHeader = styled.div`

  h2 {
    line-height: 2;
    color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
    font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 8}px` : `${+fontSizeDefault + 8}px`)};
    margin: ${(props) => (props.inPDF ? '0 0 .875rem' : '4rem 0')};
    border-bottom: ${(props) => (props.divider ? `1px solid ${props.formColor}` : null)};
    text-align: ${(props) => (props.alignment)};
  }
`;

export const MediaImage = styled.div`
  width: 100%;
  max-width: ${(props) => (
    !props.filled
      ? '600px'
      : null
  )};
  text-align: ${(props) => (
    props.placement === 'centerMedia'
      ? 'center'
      : null
  )};
  text-align: ${(props) => (
    props.placement === 'leftMedia'
      ? 'left'
      : null
  )};
  text-align: ${(props) => (
    props.placement === 'rightMedia'
      ? 'right'
      : null
  )};

  img {
    max-width: 100%;
    width: ${(props) => (props.imageSize === 'smallMedia' ? '45%' : null)};
    width: ${(props) => (props.imageSize === 'mediumMedia' ? '70%' : null)};
    width: ${(props) => (props.imageSize === 'largeMedia' ? '100' : null)};
  }
`;

export const MatrixTableWrapper = styled.table`
  width: 100%;
  border: ${(props) => (
    props.noBorder
      ? 'none'
      : null
  )};

  th, td {
    padding: 1rem .3rem;
    text-align: left;
  }

  ${(props) => (!props.noBorder ? `
    border: ${props.fieldBorder || fieldBorderDefault};
    border-collapse: separate;
    border-radius: ${props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px'};
    border-spacing: 0px;
    thead {
      display: table-header-group;
      vertical-align: middle;
      border-color: inherit;
      border-collapse: separate;
    }
    tr {
      display: table-row;
      vertical-align: inherit;
      border-color: inherit;
    }
    th, td {
      padding: 1rem .3rem; 
      text-align: left;
      vertical-align: top;
      border-left: none;   
    }
    td {
      border-top: ${props.fieldBorder || fieldBorderDefault};   
    }
    tbody tr td {
      border-top: 0.5px solid #C4C4C4;
    }
    thead .last-row .first-item, tbody .last-row .last-item {
      border-radius: ${props.formFieldBorderRadius ? `0 0 0 ${props.formFieldBorderRadius}px` : '0 0 0 3px'};
    }
  ` : `
    margin-left: -.3rem;
  `)}
`;

// thead .first-row .first-item, tbody .first-row .first-item {
// border-radius: ${props.formFieldBorderRadius
// ? `${props.formFieldBorderRadius}px 0 0 0` : '3px 0 0 0'};
// }

export const MatrixTableHeadRowWrapper = styled.tr`

  th {
    font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize}px` : `${+fontSizeDefault}px`)};
    color: #3F3E3E;
  }
`;

export const MatrixTableBodyRowWrapper = styled.tr`

  img {
    width: 1rem;
  }
`;

export const TableWrapper = styled.table`
  width: 100%;
  border: ${(props) => (
    props.noBorder
      ? 'none'
      : null
  )};

  th, td {
    padding: 1rem .3rem;
    text-align: left;
  }
  
  ${(props) => (!props.noBorder ? `
    border: ${props.fieldBorder || fieldBorderDefault};
    border-collapse: separate;
    border-radius: ${props.formFieldBorderRadius ? `${props.formFieldBorderRadius}px` : '3px'};
    border-spacing: 0px;
    thead {
      display: table-header-group;
      vertical-align: middle;
      border-color: ${props.formFieldBorderColor ? props.formFieldBorderColor : 'inherit'};
      border-collapse: separate;
    }
    tr {
      display: table-row;
      vertical-align: inherit;
      border-color: ${props.formFieldBorderColor ? props.formFieldBorderColor : 'inherit'};
    }
    th, td {
      padding: 1rem .3rem; 
      text-align: left;
      vertical-align: top;
      border-left: none;   
    }
    td {
      border-top: ${props.fieldBorder || fieldBorderDefault};   
    }
    tbody tr td {
      border-top: ${(props.formFieldBorderColor && props.formFieldBorderColor !== '#D0CEDC') ? `0.5px solid ${props.formFieldBorderColor}` : '0.5px solid #C4C4C4'};
    }
    thead .last-row .first-item, tbody .last-row .last-item {
      border-radius: ${props.formFieldBorderRadius ? `0 0 0 ${props.formFieldBorderRadius}px` : '0 0 0 3px'};
    }
  ` : `
    margin-left: -.3rem;
  `)}
`;

export const TableHeadRowWrapper = styled.tr`
  th {
    font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize}px` : `${+fontSizeDefault}px`)};
    color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
  }
`;

export const TableBodyRowWrapper = styled.tr`
`;

export const DescriptionWrapper = styled.div`
  color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
  font-size: ${(props) => (props.formFontSize ? `${+props.formFontSize + 4}px` : `${+fontSizeDefault + 4}px`)};
  line-height: 2;
  margin: ${(props) => (props.inPDF ? '0 0 .875rem' : '4rem 0')};
  text-align: ${(props) => (props.alignment)};
`;

export const RowFieldWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: no-wrap;

  ${(props) => !props.inPDF && `
    border-color: ${props.isDraggingOver ? 'red' : null};
    border: ${fieldBorderDefault};
    border-radius: 3px;
    padding: ${fieldPaddingDefault};
  `}

  > div {
    flex: 1;
    
    + * {
      margin-left: 1rem;
    }
  }
`;

export const SignaturePad = styled.div`
  border-bottom: ${(props) => props.fieldBorder || fieldBorderDefault};
  background-color: white;
  height: 58px;
  width: ${(props) => (props.flexGrow ? 'initial' : '100%')};
  flex-grow: ${(props) => (props.flexGrow ? '1' : null)};
`;

export const RequiredText = styled.span`
  font-size: 12px;
  margin-left: .5rem;
  color: ${(props) => (props.formColor ? props.formColor : formColorDefault)};
  opacity: .8;
`;

export default {
  PageFieldWrapper,
  InputWrapper,
  LabelWrapper,
  SubtextWrapper,
  LabeledWrapper,
  LabeledInputWrapper,
  LabeledButton,
  LongTextInput,
  ImageChoiceWrapper,
  ImageChoice,
  ImageChoiceOptionWrapper,
  SmileyChoiceWrapper,
  SmileyImage,
  ScaleWrapper,
  ScaleImage,
  ScaleLabel,
  ScaleOptionInput,
  DateRangeWrapper,
  DateRangeLabel,
  DateRangeField,
  DateLabel,
  DateLabelWrapper,
  DateTypeWrapper,
  SelectOptionWrapper,
  SelectOption,
  SelectInput,
  SelectLabel,
  OtherOptionWrapper,
  OtherOptionInput,
  OtherOptionLabel,
  PhoneWrapper,
  PhoneButton,
  PhoneInput,
  SectionHeader,
  MediaImage,
  TableWrapper,
  TableHeadRowWrapper,
  TableBodyRowWrapper,
  DescriptionWrapper,
  RowFieldWrapper,
  MatrixTableWrapper,
  MatrixTableHeadRowWrapper,
  MatrixTableBodyRowWrapper,
  SignaturePad,
  RequiredText,
};
