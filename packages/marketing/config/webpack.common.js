const htmlwebpackPlugin = require('html-webpack-plugin'); // generates html file and injects bundles
const { plugins } = require('../../container/config/webpack.common');

module.exports = {
  module: {
    rules: [
        {       
            test: /\.m?js$/,
            exclude: /node_modules/,
            use: {
                loader: 'babel-loader',
                options: {
                    presets: ['@babel/preset-react', '@babel/preset-env'],
                    plugins: ['@babel/plugin-transform-runtime']
                }
            }
        }
    ]
  },
  plugins: [
    new htmlwebpackPlugin({
        template: './public/index.html'
    })
  ]
};