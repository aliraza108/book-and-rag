import React from 'react';

const SkipToContentLink: React.FC = () => {
  return (
    <a href="#main-content" className="skip-to-content"
       style={{
         position: 'absolute',
         left: '-999px',
         width: '1px',
         height: '1px',
         overflow: 'hidden',
         zIndex: '9999',
         backgroundColor: '#fefefe',
         color: '#333',
         padding: '8px',
         textDecoration: 'none',
         '&:focus': {
           left: '0',
           width: 'auto',
           height: 'auto',
         }
       }}
    >
      Skip to main content
    </a>
  );
};

export default SkipToContentLink;
