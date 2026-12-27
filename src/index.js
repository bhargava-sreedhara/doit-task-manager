
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';

import App from './App';

import './index.css';

import reportWebVitals from './reportWebVitals';
import AuthContext from './context/AuthContext';
import MessagesContext from './context/MessagesContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<AuthContext >
    <MessagesContext >
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </MessagesContext>
</AuthContext>    
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
