import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';

// With trailingSlash enabled, Docusaurus appends a slash to every internal
// link, including links to static files (PDF, STEP, XLSX, ZIP...), which then
// 404. Render those links as plain anchors so the file URL stays untouched.
const FILE_EXTENSION = /\.(pdf|step|stp|xlsx|xls|zip|csv|stl|3mf|png|jpe?g|gif|svg|webp)$/i;

function isStaticFileLink(href) {
  if (typeof href !== 'string' || !href.startsWith('/')) {
    return false;
  }
  const pathname = href.split(/[?#]/)[0];
  return FILE_EXTENSION.test(pathname);
}

export default {
  ...MDXComponents,
  a: (props) => {
    if (isStaticFileLink(props.href)) {
      return <a {...props} />;
    }
    return <MDXComponents.a {...props} />;
  },
};
