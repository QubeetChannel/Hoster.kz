const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

let CopyWebpackPlugin;
try {
  CopyWebpackPlugin = require('copy-webpack-plugin');
} catch (_) {
  CopyWebpackPlugin = null;
}

const plugins = [
  new HtmlWebpackPlugin({
    template: './src/index.html',
  }),
];
if (CopyWebpackPlugin) {
  plugins.push(new CopyWebpackPlugin({
    patterns: [{ from: 'src/assets', to: 'assets' }],
  }));
}

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.[contenthash].js',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      {
        test: /\.html$/,
        use: [
          {
            loader: 'html-loader',
            options: {
              esModule: false,
              sources: {
                list: [
                  { tag: 'img', attribute: 'src', type: 'src' },
                  { tag: 'img', attribute: 'srcset', type: 'srcset' },
                  { tag: 'link', attribute: 'href', type: 'src' },
                ],
              },
            },
          },
        ],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
        type: 'asset/resource',
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/fonts/[name][ext]',
        },
      },
    ],
  },
  plugins,
  devServer: {
    static: './dist',
    port: 8080,
  },
};
