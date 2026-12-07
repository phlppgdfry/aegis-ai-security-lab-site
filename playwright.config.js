const {defineConfig}=require('@playwright/test');
const requested=process.env.AEGIS_BROWSER_MATRIX||'chromium';
const browsers=requested==='1'?['chromium','firefox','webkit']:requested.split(',');
if(browsers.some(name=>!['chromium','firefox','webkit'].includes(name)))throw Error('Unsupported browser matrix');
module.exports=defineConfig({projects:browsers.map(browserName=>({name:browserName,use:{browserName}})),testDir:'./tests',workers:1,timeout:30000,reporter:'list',use:{baseURL:process.env.AEGIS_SITE_URL||'http://127.0.0.1:8044/',trace:'off',screenshot:'off'},webServer:process.env.AEGIS_SITE_URL?undefined:{command:'python3 -m http.server 8044 --bind 127.0.0.1 --directory site',url:'http://127.0.0.1:8044',reuseExistingServer:!process.env.CI}});
