const {createProxyMiddleware} = require('http-proxy-middleware');
// This may or may not be necessary depending on your version of node
// Internal certificates require that we tell node where the .pem file is for certificate validation.
// Execute this command to convert the .cer file to .pem using openssl
//    
//    openssl x509 -in certificatename.cer -outform PEM -out certfilename.pem
// 
// Add a new environment variable: NODE_EXTRA_CA_CERTS pointing to it.

const stdProxyConfig = target => {
    return createProxyMiddleware({
        auth: `${process.env.USER}:${process.env.PASS}`,
        target: target,
        secure: false,
        changeOrigin: true,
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
    })
}

const EBDT_PROD = 'https://ebdt.ebnet.gdeb.com'
const EBDT_STG = 'https://ebdt-stg.ebnet.gdeb.com'
const EBDT_DEV = 'https://ebdt-dev.ebnet.gdeb.com'

const EBDTW_PROD = 'https://ebdtw-prd.ebnet.gdeb.com';
const EBDTW_STG = 'https://ebdtw-stg.ebnet.gdeb.com';
const EBDTW_DEV = 'https://ebdtw-dev.ebnet.gdeb.com';

const PMI_STAGE = 'https://pmi-searchlight-stg.ipde.gdeb.com:7111';
const PMI_DEV = 'https://pmi-searchlight-dev.ipde.gdeb.com:7111';
const PMI_PROD =  'https://pmi-searchlight.ipde.gdeb.com:7111';

const MOBILE_ERS_DMYTRO = 'http://eb10008355:7001'
const MOBILE_ERS_CALLHAN = 'http://ah935529eb:7001'



module.exports = function(app) {
    app.use('/rest', stdProxyConfig(EBDTW_STG));
    //app.use('/rest', stdProxyConfig(EBDTW_PROD));
    app.use('/rest_ejb', stdProxyConfig(EBDTW_STG));
    //app.use('/rest_ejb', stdProxyConfig(EBDTW_PROD));
    //app.use('/Mobile_ERS/rest', stdProxyConfig(MOBILE_ERS_CALLHAN));
    //app.use('/Mobile_ERS/rest', stdProxyConfig(MOBILE_ERS_DMYTRO));
    app.use('/Mobile_ERS/rest', stdProxyConfig(EBDTW_STG));
    //app.use('/rest_ejb', stdProxyConfig(EBDT_STG));
    // app.use('/rest', stdProxyConfig(EBDT_STG));
    //app.use('/searchlight/api/v1/view', stdProxyConfig(PMI_PROD));
    app.use('/searchlight/api/v1/view', stdProxyConfig(PMI_STAGE));

}
