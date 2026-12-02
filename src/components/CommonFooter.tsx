import React from 'react';
import { CommonFooter as CommonFooterJS } from './CommonFooter.jsx';

export const CommonFooter: React.FC<{ isDarkMode?: boolean }> = ({ isDarkMode = false }) => {
  return <CommonFooterJS isDarkMode={isDarkMode} />;
};
