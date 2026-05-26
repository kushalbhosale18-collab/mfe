const { merge } = require('webpack-merge'); // merges common webpack 
const moduleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin'); // module federation plugin
const packageJson = require('../package.json'); // dependencies from package.json
const commonConfig = require('./webpack.common'); // common webpack config

const domain = process.env.PRODUCTION_DOMAIN;
const prodConfig = {
    mode: 'production',
    output: {
        filename: '[name].[contenthash].js',
        //publicPath: domain
    },   
    plugins: [
        new moduleFederationPlugin({
            name: 'container',
            remotes: {  
                marketing: `marketing@${domain}/marketing/remoteEntry.js`
            },
            shared: packageJson.dependencies // can also be use to share all dependencies
        })
    ]
};

module.exports = merge(commonConfig, prodConfig);
