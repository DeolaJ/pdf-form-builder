/* eslint-disable max-lines-per-function */
import React from 'react';
import { Global, css } from '@emotion/react';
import Notifications from './notifications';
import Header from './connect-header';
import PdfView from './connect-pdfview';
import ErrorBoundary from './layout/connect-layouts/connect-error-boundary';
import Footer from './layout/footer';

const App = () => (
    <>
      <Global
        styles={css`
          html, body {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          * {
            box-sizing: inherit;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Oxygen-Sans, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
          }
          body * {
            box-sizing: border-box;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Oxygen-Sans, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
          }
          a {
            text-decoration: none;
          }
          select, input {
            outline: none;
          }
          button {
            display: inline-block;
            cursor: pointer;
            border-radius: 2px;
            outline: none;
            font-weight: 500;
            :disabled {
              opacity: .5;
              cursor: not-allowed;
            }
          }
          #pdf-root {
            min-height: 100vh;
            background: #E5E5E5;
          }
        `}
      />
      <Notifications />
      <ErrorBoundary
        content="Please reload this page to clear all errors"
      >
        <Header />
        <PdfView />
        {/* <Footer /> */}
      </ErrorBoundary>
    </>
);


export default App;
