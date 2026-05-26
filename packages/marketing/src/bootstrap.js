import React from "react";
import ReactDOM from "react-dom";

import App from "./app";

// mount function to handele render 

const mount = (el) => {
    //el.innerHTML = '<h1>Marketing App</h1>'
    ReactDOM.render(<App />, el);
}


//development
if (process.env.NODE_ENV === 'development') {
    const devRoot = document.querySelector('#_marketing-dev-root');     
    if (devRoot) {
        mount(devRoot);
    }
}


//production 
export { mount };