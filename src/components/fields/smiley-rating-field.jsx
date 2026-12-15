/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import React from 'react';
import PropTypes from 'prop-types';
import { Text, View } from '@react-pdf/renderer';
import { FiSmile, FiFrown, FiMeh, FiHeart } from 'react-icons/fi';
import { BsEmojiAngry } from 'react-icons/bs';
import { PdfSmiley } from '../partials/pdf-icons';
import {
  PageFieldWrapper, LabelWrapper, SmileyChoiceWrapper, SubtextWrapper,
  RequiredText,
} from '../partials/page-field-design/common';
import {
  pdfFieldStylesDefaults, pdfFieldConstantsDefaults, fieldStylesDefaults, pdfFieldStylesPropTypes,
  pdfFieldConstantsPropTypes, fieldStylesPropTypes,
} from '../partials/prop-types/pdf-style-proptypes';
import ControlPropType from '../partials/prop-types/control-proptype';

const SmileyRatingField = ({
  ctrl = smileyRatingFieldDefaultProps.ctrl,
  type,
  inTable = smileyRatingFieldDefaultProps.inTable,
  pdfFieldStyles = smileyRatingFieldDefaultProps.pdfFieldStyles,
  pdfFieldConstants = smileyRatingFieldDefaultProps.pdfFieldConstants,
  fieldStyles = smileyRatingFieldDefaultProps.fieldStyles,
  inRow = smileyRatingFieldDefaultProps.inRow,
}) => {
  const smileyMap = [
    {
      label: 'angry',
      image_id: <BsEmojiAngry size={24} />,
    },
    {
      label: 'sad',
      image_id: <FiFrown size={24} />,
    },
    {
      label: 'neutral',
      image_id: <FiMeh size={24} />,
    },
    {
      label: 'happy',
      image_id: <FiSmile size={24} />,
    },
    {
      label: 'love',
      image_id: <FiHeart size={24} />,
    },
  ];

  const inPDF = Boolean(fieldStyles && fieldStyles.radioWidth);
  switch (type) {
    case 'page': {
      if (inTable) {
        return (
          <PageFieldWrapper
            className="smiley-rating inTable"
          >
            <SmileyChoiceWrapper>
              {
                smileyMap.map((smiley) => (
                  <React.Fragment key={smiley.label}>
                    {smiley.image_id}
                  </React.Fragment>
                ))
              }
            </SmileyChoiceWrapper>
          </PageFieldWrapper>
        );
      }

      return (
        <PageFieldWrapper
          className="smiley-rating"
          sideLayout={!inRow && fieldStyles.sideLayout}
          inRow={inRow}
        >
          <LabelWrapper
            htmlFor={`fp-${ctrl.internal_id}`}
            formColor={fieldStyles.formColor}
            labelTransform={fieldStyles.labelTransform}
            formFontSize={fieldStyles.formFontSize}
            sideLayout={!inRow && fieldStyles.sideLayout}
          >
            {ctrl.props.label || 'Smiley Rating'}
            {
              ctrl.props.required && (
                <RequiredText formColor={fieldStyles.formColor}>
                  (required)
                </RequiredText>
              )
            }
          </LabelWrapper>
          <SmileyChoiceWrapper
            flexGrow={!inRow && fieldStyles.sideLayout}
          >
            {
              smileyMap.map((smiley) => (
                <React.Fragment key={smiley.label}>
                  {smiley.image_id}
                </React.Fragment>
              ))
            }
          </SmileyChoiceWrapper>
          <SubtextWrapper
            sideLayout={!inRow && fieldStyles.sideLayout}
          >
            {ctrl.props.subtext || (!inPDF ? '*Descriptive text' : '')}
          </SubtextWrapper>
        </PageFieldWrapper>
      );
    }

    case 'pdf': {
      if (inTable) {
        return (
          <View
            style={[
              pdfFieldStyles.viewWrapperNoSide,
              { marginBottom: '0' },
            ]}
          >
            <View style={pdfFieldConstants.smileyWrapper}>
              {
                smileyMap.map((smiley, index) => (
                  <React.Fragment key={smiley.label}>
                    <PdfSmiley
                      mood={smiley.label}
                      size={15}
                      style={[pdfFieldConstants.smileyImage, { width: '15px' }, index === (smileyMap.length - 1) && { marginRight: '0' }]}
                    />
                  </React.Fragment>
                ))
              }
            </View>
          </View>
        );
      }

      return (
        <View
          style={[
            inRow ? pdfFieldStyles.viewWrapperNoSide : pdfFieldStyles.viewWrapper,
          ]}
          wrap={false}
        >
          <Text
            style={inRow ? pdfFieldStyles.labelNoSide : pdfFieldStyles.label}
          >
            {ctrl.props.label || 'Smiley Rating'}
            {
              ctrl.props.required && (
                <>
                  {'  '}
                  (required)
                </>
              )
            }
          </Text>
          <View
            style={[
              pdfFieldConstants.smileyWrapper,
              !inRow && pdfFieldStyles.sideContainers,
            ]}
            wrap={false}
          >
            {
              smileyMap.map((smiley, index) => (
                <React.Fragment key={smiley.label}>
                  <PdfSmiley
                    mood={smiley.label}
                    size={30}
                    style={[pdfFieldConstants.smileyImage, index === (smileyMap.length - 1) && { marginRight: '0' }]}
                  />
                </React.Fragment>
              ))
            }
          </View>
          <Text
            style={inRow ? pdfFieldStyles.subtextNoSide : pdfFieldStyles.subtext}
          >
            {ctrl.props.subtext}
          </Text>
        </View>
      );
    }

    default: return null;
  }
};

const smileyRatingFieldDefaultProps = {
  inTable: false,
  ctrl: {
    type: '',
    internal_id: '',
    display_id: '',
    formattedValue: '',
    is_row: false,
    table_props: [],
    value: '',
    validationError: '',
    props: {},
  },
  tableCtrl: {},
  pdfFieldStyles: pdfFieldStylesDefaults,
  pdfFieldConstants: pdfFieldConstantsDefaults,
  fieldStyles: fieldStylesDefaults,
  inRow: false,
};

SmileyRatingField.propTypes = {
  ctrl: PropTypes.shape(ControlPropType),
  type: PropTypes.string.isRequired,
  inTable: PropTypes.bool,
  tableCtrl: PropTypes.shape({
    label: PropTypes.string,
    title: PropTypes.string,
    subtext: PropTypes.string,
    required: PropTypes.bool,
  }),
  pdfFieldStyles: PropTypes.shape(pdfFieldStylesPropTypes),
  pdfFieldConstants: PropTypes.shape(pdfFieldConstantsPropTypes),
  fieldStyles: PropTypes.shape(fieldStylesPropTypes),
  inRow: PropTypes.bool,
};

export default SmileyRatingField;
