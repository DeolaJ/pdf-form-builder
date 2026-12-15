import React from 'react';
import PropTypes from 'prop-types';

const FieldListReset = ({
  fieldsListKey, children,
}) => (
  <React.Fragment key={fieldsListKey}>
    { children }
  </React.Fragment>
);

FieldListReset.propTypes = {
  fieldsListKey: PropTypes.number.isRequired,
  children: PropTypes.node.isRequired,
};

export default FieldListReset;
