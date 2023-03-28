const webpack = require('webpack')
const path = require('path')
var HtmlWebpackPlugin = require('html-webpack-plugin')

//hostname path for DXC web services
 const EBDT_BASE = 'https://ebdtw-dev.ebnet.gdeb.com'          //DEV
 // const EBDT_BASE = 'https://ebdtw-stg.ebnet.gdeb.com'          //STAGE
 // const EBDT_BASE = 'https://ebdtw-prd.ebnet.gdeb.com'      //PROD

 //hostname path for PMI Searchlight services
 const PMI_SEARCHLIGHT = 'https://pmi-searchlight-dev.ipde.gdeb.com:7111'          //DEV
//  const PMI_SEARCHLIGHT = 'https://pmi-searchlight-stg.ipde.gdeb.com:7111'          //STAGE
//  const PMI_SEARCHLIGHT = 'https://pmi-searchlight-prd.ipde.gdeb.com:7111'          //DEV
 
//hostname for CPJ local testing
const WYNN_BASE = 'http://EB10008364:7001/'
const CALLHANSBASE = 'http://ah935529eb:7001/'
const JORDAN_BASE = 'http://ah944057eb:7001/'
const TIM_BASE = 'http://ah900070eb:7001/'
const SPARE_BOX = 'http://ah935370eb:7001/'
const IMAGESITE_BASE = 'https://ipde-pdfcn-prd.ipde.gdeb.com'

module.exports = {
  entry: {
    index: ['babel-polyfill', './src/index.js']
  },
  
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              require.resolve('@babel/preset-env'),
              require.resolve('@babel/preset-react')
            ],
            plugins: [
              require.resolve('@babel/plugin-syntax-dynamic-import'),
              require.resolve('@babel/plugin-proposal-class-properties')
            ]
          }
        }
      },
      {
        test: /\.html$/,
        use: [
          {
            loader: "html-loader"
          }
        ]
      },
      {
        test:/\.css$/,
        use:['style-loader','css-loader']
      },
      {
        test:/\.(png|woff|woff2|eot|ttf|svg|gif)$/,
        loader:'url-loader?limit=100000'
      }
    ]
  },
  mode: 'development',
  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/Mobile_ERS/',
    filename: 'index_bundle_[hash].js'
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(),
    new HtmlWebpackPlugin({
      template: "./template.html",
      filename:'./index.html'
    })
  ],
  devServer: {
    contentBase: path.join(__dirname, 'dist'),
    hot: true,
    historyApiFallback: {index: '/Mobile_ERS/index.html'},
    publicPath: '/Mobile_ERS/',
    proxy: {
      '/rest_ejb': {
        target: EBDT_BASE,
        secure: false,
        changeOrigin: true,
        autoRewrite: true,
        followRedirects: true,
        onProxyRes: proxyRes => {
          proxyRes.headers['www-authenticate'] = proxyRes.headers['www-authenticate'] && proxyRes.headers['www-authenticate'].split(',')
          proxyRes.headers['authorization'] = proxyRes.headers['authorization'] && proxyRes.headers['authorization'].split(',')
        },
        onProxyReq: proxyReq => {
          if (proxyReq.getHeader('Origin')) {
            proxyReq.removeHeader('Origin');
          }
        }
      },
      '/ersso': {
        target: EBDT_BASE,
        secure: false,
        changeOrigin: true,
        autoRewrite: true,
        followRedirects: true,
        onProxyRes: proxyRes => {
          proxyRes.headers['www-authenticate'] = proxyRes.headers['www-authenticate'] && proxyRes.headers['www-authenticate'].split(',')
          proxyRes.headers['authorization'] = proxyRes.headers['authorization'] && proxyRes.headers['authorization'].split(',')
        },
        onProxyReq: proxyReq => {
          if (proxyReq.getHeader('Origin')) {
            proxyReq.removeHeader('Origin');
          }
        }
      },
      '/rest/ersso/': {
        target: EBDT_BASE,
        secure: false,
        changeOrigin: true,
        autoRewrite: true,
        followRedirects: true,
        onProxyRes: proxyRes => {
          proxyRes.headers['www-authenticate'] = proxyRes.headers['www-authenticate'] && proxyRes.headers['www-authenticate'].split(',')
          proxyRes.headers['authorization'] = proxyRes.headers['authorization'] && proxyRes.headers['authorization'].split(',')
        },
        onProxyReq: proxyReq => {
          if (proxyReq.getHeader('Origin')) {
            proxyReq.removeHeader('Origin');
          }
        }
      },
      '/rest': {
        target: EBDT_BASE,
        secure: false,
        changeOrigin: true,
        autoRewrite: true,
        followRedirects: true,
        onProxyRes: proxyRes => {
          proxyRes.headers['www-authenticate'] = proxyRes.headers['www-authenticate'] && proxyRes.headers['www-authenticate'].split(',')
          proxyRes.headers['authorization'] = proxyRes.headers['authorization'] && proxyRes.headers['authorization'].split(',')
        },
        onProxyReq: proxyReq => {
          if (proxyReq.getHeader('Origin')) {
            proxyReq.removeHeader('Origin');
          }
        }
      },
      '/Mobile_ERS/rest': {
        // target:TIM_BASE,
        target:WYNN_BASE,
        // target:CALLHAN_BASE,
        // target:JORDAN_BASE,
        secure: false,
        changeOrigin: true,
        autoRewrite: true,
        followRedirects: true,
        onProxyRes: proxyRes => {
          proxyRes.headers['www-authenticate'] = proxyRes.headers['www-authenticate'] && proxyRes.headers['www-authenticate'].split(',')
          proxyRes.headers['authorization'] = proxyRes.headers['authorization'] && proxyRes.headers['authorization'].split(',')
        },
        onProxyReq: proxyReq => {
          if (proxyReq.getHeader('Origin')) {
            proxyReq.removeHeader('Origin');
          }
        }
      },
      '/EQServiceApp': {
        target: EBDT_BASE,
        secure: false,
        changeOrigin: true,
        autoRewrite: true,
        followRedirects: true,
        onProxyRes: proxyRes => {
          proxyRes.headers['www-authenticate'] = proxyRes.headers['www-authenticate'] && proxyRes.headers['www-authenticate'].split(',')
          proxyRes.headers['authorization'] = proxyRes.headers['authorization'] && proxyRes.headers['authorization'].split(',')
        },
        onProxyReq: proxyReq => {
          if (proxyReq.getHeader('Origin')) {
            proxyReq.removeHeader('Origin');
          }
        }
      },
      '/Mobile_ERS/*': {
        target: 'http://localhost:8080/',
        // target: 'http://ah886215eb:8080/',
        // target: 'http://ah944057eb:8080/',
        pathRewrite: { '^/Mobile_ERS/': '' }
      },
      '/searchlight/*': {
        target: PMI_SEARCHLIGHT,
        secure: false,
        changeOrigin: true,
        autoRewrite: true,
        followRedirects: true,
        onProxyRes: proxyRes => {
          proxyRes.headers['www-authenticate'] = proxyRes.headers['www-authenticate'] && proxyRes.headers['www-authenticate'].split(',')
          proxyRes.headers['authorization'] = proxyRes.headers['authorization'] && proxyRes.headers['authorization'].split(',')
        },
        onProxyReq: proxyReq => {
          if (proxyReq.getHeader('Origin')) {
            proxyReq.removeHeader('Origin');
          }
        }
      },
    }
  },
  
  resolve: {
    extensions: ['*', '.js', '.jsx']
  },
  optimization: {
    usedExports: true
  }
  
};