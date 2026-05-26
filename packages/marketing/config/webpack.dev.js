const { merge } = require('webpack-merge'); // merges common webpack 
const htmlwebpackPlugin = require('html-webpack-plugin'); // generates html file and injects bundles
const moduleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin'); // module federation plugin
const packageJson = require('../package.json'); // dependencies from package.json

const commonConfig = require('./webpack.common'); // common webpack config


const devConfig = {
    mode: 'development',
    devServer: {
        port: 8081,
        historyApiFallback: {
            index: 'index.html'
        }
    },
    plugins: [
        new moduleFederationPlugin({
            name: 'marketing',
            filename: 'remoteEntry.js',
            exposes: {
                './MarketingApp': './src/bootstrap'
            },
            shared: ['react', 'react-dom'] // [packageJson] // can also be use to share all dependencies
        }),
        new htmlwebpackPlugin({
            template: './public/index.html'
        })
    ]
};

module.exports = merge(commonConfig, devConfig);
