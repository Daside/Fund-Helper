const webpack = require('webpack');
const ejs = require('ejs');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const ExtensionReloader = require('webpack-extension-reloader');
const {
  VueLoaderPlugin
} = require('vue-loader');
const {
  version
} = require('./package.json');

const config = {
  mode: process.env.NODE_ENV,
  context: __dirname + '/src',
  entry: {
    'background': './background.js',
    'popup/popup': './popup/popup.js',
    'options/options': './options/options.js',
    'main': './main.js',
  },
  output: {
    path: __dirname + '/dist',
    filename: '[name].js',
  },
  resolve: {
    extensions: ['.js', '.vue'],
  },
  devServer: {
    port: 8000,
    open: false,
    hot: false,
    contentBase: __dirname + '/dist',
    allowedHosts: ['all'],
    proxy: {
      '/api/proxy/fundsuggest': {
        target: 'https://fundsuggest.eastmoney.com',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          '^/api/proxy/fundsuggest': ''
        },
        headers: {
          'Referer': 'https://fund.eastmoney.com/',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      },
      '/api/proxy/push2': {
        target: 'https://push2.eastmoney.com',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          '^/api/proxy/push2': ''
        },
        headers: {
          'Referer': 'https://fund.eastmoney.com/',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      },
      '/api/proxy/fundmobapi': {
        target: 'https://fundmobapi.eastmoney.com',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          '^/api/proxy/fundmobapi': ''
        },
        headers: {
          'Referer': 'https://fund.eastmoney.com/',
          'User-Agent': 'EMProjJijin/6.2.8 (iPhone; iOS 14.4; Scale/2.00)',
          'deviceid': 'xxx'
        }
      },
      '/api/proxy/emwap': {
        target: 'https://emwap.eastmoney.com',
        changeOrigin: true,
        secure: false,
        pathRewrite: {
          '^/api/proxy/emwap': ''
        },
        headers: {
          'Referer': 'https://fund.eastmoney.com/',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      }
    }
  },
  module: {
    rules: [{
        test: /\.vue$/,
        loaders: 'vue-loader',
      },
      {
        test: /\.js$/,
        loader: 'babel-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
      {
        test: /\.scss$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader', {
          loader: 'sass-loader',
          options: {
            sassOptions: {
              quietDeps: true,
            }
          }
        }],
      },
      {
        test: /\.sass$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader', {
          loader: 'sass-loader',
          options: {
            sassOptions: {
              quietDeps: true,
              indentedSyntax: true,
            }
          }
        }],
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg|ico)$/,
        loader: 'file-loader',
        options: {
          name: '[path][name].[ext]',
          outputPath: '/images/',
          emitFile: true,
          esModule: false,
        },
      },
      {
        test: /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
        loader: 'file-loader',
        options: {
          name: '[path][name].[ext]',
          outputPath: '/fonts/',
          emitFile: true,
          esModule: false,
        },
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
      'process.env.VUE_APP_API_BASE_URL': JSON.stringify(
        process.env.NODE_ENV === 'development' || !process.env.NODE_ENV ? 'http://localhost:8000' : ''
      ),
      global: 'window',
    }),
    new VueLoaderPlugin(),
    new MiniCssExtractPlugin({
      filename: '[name].css',
    }),
    new CopyPlugin([{
        from: 'icons',
        to: 'icons',
        ignore: ['icon.xcf']
      },
      {
        from: 'popup/popup.html',
        to: 'popup/popup.html',
        transform: transformHtml
      },
      {
        from: 'options/options.html',
        to: 'options/options.html',
        transform: transformHtml
      },
      {
        from: 'index.html',
        to: 'index.html',
        transform: transformHtml
      },
      {
        from: 'manifest.json',
        to: 'manifest.json',
        transform: (content) => {
          const jsonContent = JSON.parse(content);
          jsonContent.version = version;

          if (process.env.NODE_ENV === 'development') {
            //   jsonContent['content_security_policy'] = "script-src 'self' 'unsafe-eval'; object-src 'self'";
            //   jsonContent['content_security_policy'] ="script-src 'self' https://jic.talkingdata.com; object-src 'self'";
            jsonContent['content_security_policy'] = "script-src 'self' 'unsafe-eval' https://jic.talkingdata.com; object-src 'self'";
          }

          return JSON.stringify(jsonContent, null, 2);
        },
      },
    ]),
  ],
};

if (process.env.NODE_ENV === 'production') {
  config.plugins = (config.plugins || []).concat([
    new webpack.DefinePlugin({
      'process.env': {
        NODE_ENV: '"production"',
      },
    }),
  ]);
}

if (process.env.HMR === 'true') {
  config.plugins = (config.plugins || []).concat([
    new ExtensionReloader({
      manifest: __dirname + '/src/manifest.json',
    }),
  ]);
}

function transformHtml(content) {
  // return ejs.render(content.toString(), {
  //   ...process.env,
  //   NODE_ENV: process.env.NODE_ENV || 'development',
  // });
  return ejs.render(content.toString(), {
    ...process.env,
    NODE_ENV: process.env.NODE_ENV || 'development',
  });
}

module.exports = config;