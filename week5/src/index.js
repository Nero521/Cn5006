import React from 'react';
import { createRoot } from 'react-dom/client'; // new API
import './index.css';
import AppColor from './AppbackgroundColor';
import reportWebVitals from './reportWebVitals';

const container = document.getElementById('root');
const root = createRoot(container); 

root.render(
  <React.StrictMode>
    <AppColor heading="This is first element" lbl="Name :" color="green" />
    <AppColor heading="This is second element" lbl="Name :" color="blue" />
    <AppColor heading="This is third element" lbl="Name :" color="yellow" />
  </React.StrictMode>
);

reportWebVitals();
