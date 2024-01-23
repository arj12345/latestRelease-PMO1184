import axios, {AxiosRequestConfig, AxiosResponse, AxiosError, InternalAxiosRequestConfig} from 'axios';
import {THROTTLED_SUBDIRECTORIES} from '../constants/Urls';

axios.defaults.withCredentials = true;
// axios.defaults.headers.put['Content-Encoding'] = 'gzip, deflate, br'
const throttleFrequency = 100;
const cookieBlockInterval = 1000*60*25;

const cookieBlockTimes: {[key:string]: number} = {};
const cookieBlock : {[key:string]: any} = {};
const cookieBlockResolver: {[key:string]: any} = {};
const getCookieTimeoutSubDirectory = (url: string | null | undefined) => {   
    if(!url)return null;
    if(url.startsWith('/')){
        return url.split('/')[1];
    }else{
        return url.split('/')[3];
    }
}
const clearCookieBlock = (url: string | null | undefined) => {
    const subdir = url&&getCookieTimeoutSubDirectory(url); 
    if(subdir){
        cookieBlockTimes[subdir] = Date.now();
        cookieBlockResolver[subdir]&&cookieBlockResolver[subdir]();
        cookieBlockResolver[subdir] = null;
    }
}

const throttleCount: {[key: string]: number} = {};
const getThrottledSubDirectory = (url: string | undefined) => THROTTLED_SUBDIRECTORIES.find(subdir => url&&url.startsWith(subdir));
THROTTLED_SUBDIRECTORIES.forEach(subdir => {
    throttleCount[subdir] = 0;
});

const throttle = (config: InternalAxiosRequestConfig<any>) => {
    const cookieTimeoutSubDir = getCookieTimeoutSubDirectory(config&&config.url);
    const throttleSubDir = getThrottledSubDirectory(config&&config.url);
    // Adapters are used by us to mock requests and to handle wrapped requests, we will excape valve them because they don't actually hit the network... for the time being
    if(config&&config.adapter) return config;
    // Throttled requests
    if(throttleSubDir){
        if(cookieTimeoutSubDir){
            // If the block exists already, await it then proceed
            if(cookieBlock[cookieTimeoutSubDir]){
                return new Promise<void |  InternalAxiosRequestConfig<any>>((resolve) => {
                    Promise.resolve(cookieBlock[cookieTimeoutSubDir])
                    .then(()=>{
                        const delay = (throttleCount[throttleSubDir]||0)*throttleFrequency;
                        if(delay){
                            // console.log(`Delaying blocked call ${config.url} ${delay}ms due to throttle.`);
                            setTimeout(()=>{
                                // console.log(`Resolving ${config.url} throttled call.`)
                                return resolve(config);
                            }, delay);
                            throttleCount[throttleSubDir] = (throttleCount[throttleSubDir]||0) + 1;
                        }else{
                            // console.log(`Invoking blocked call ${config.url} without throttle.`);
                            throttleCount[throttleSubDir] = (throttleCount[throttleSubDir]||0) + 1;
                            resolve(config);
                        }
                    })
                })
            }
            // Check the last request timestamp, set the block if needed
            else if(!cookieBlockTimes[cookieTimeoutSubDir] || Date.now() - cookieBlockTimes[cookieTimeoutSubDir] > cookieBlockInterval){
                // console.log(`Engaging cookie refresh block on ${cookieTimeoutSubDir}`);
                cookieBlock[cookieTimeoutSubDir] = new Promise((blockResolve) => {
                    cookieBlockResolver[cookieTimeoutSubDir] = () => {
                        // console.log(`Removing cookie refresh block on ${cookieTimeoutSubDir}`);
                        blockResolve(null);
                    }
                })
            }
        }
        return new Promise<void | InternalAxiosRequestConfig<any>>((resolve) => {
            const delay = (throttleCount[throttleSubDir]||0)*throttleFrequency;
            if(delay){
                // console.log(`Delaying ${config.url} ${delay}ms due to throttle.`);
                setTimeout(()=>{
                    // console.log(`Resolving ${config.url} throttled call.`)
                    return resolve(config);
                }, delay);
                throttleCount[throttleSubDir] = (throttleCount[throttleSubDir]||0) + 1;
            }else{
                // console.log(`Invoking ${config.url} without throttle.`);
                throttleCount[throttleSubDir] = (throttleCount[throttleSubDir]||0) + 1;
                return resolve(config);
            }
        })
    }
    // Non-throttled
    else{
        if(cookieTimeoutSubDir){
            // If the block exists already, await it then proceed
            if(cookieBlock[cookieTimeoutSubDir]){
                return new Promise<any | InternalAxiosRequestConfig<any>>((resolve) => {
                    Promise.resolve(cookieBlock[cookieTimeoutSubDir])
                    .then(()=>{
                        resolve(config);
                    })
                })
            }
            // Check the last request timestamp, set the block if needed
            else if(!cookieBlockTimes[cookieTimeoutSubDir] || Date.now() - cookieBlockTimes[cookieTimeoutSubDir] > cookieBlockInterval){
                cookieBlock[cookieTimeoutSubDir] = new Promise<void| InternalAxiosRequestConfig<any>>((resolve) => {
                    // console.log(`Engaging cookie refresh block on ${cookieTimeoutSubDir}`);
                    cookieBlockResolver[cookieTimeoutSubDir] = () => {
                        // console.log(`Removing cookie refresh block on ${cookieTimeoutSubDir}`);
                        resolve();
                    }
                });
            }
        }
        return Promise.resolve(config);
    }
}

const NO_DATA = 'NO_DATA';
const retriedUrls: {[key:string]: {[key:string]:Array<string>}} = {};
const retry = (config: AxiosRequestConfig) => {
    if(config&&config.method&&config.url){
        retriedUrls[config.method] = {...(retriedUrls[config.method]||{})};
        retriedUrls[config.method][config.url] = [...(retriedUrls[config.method][config.url]||[]), config.data?config.data:NO_DATA];
    }
}
const wasRetried = (config: AxiosRequestConfig) => !!(config&&config.method&&config.url&&retriedUrls[config.method]&&retriedUrls[config.method][config.url]&&retriedUrls[config.method][config.url].find(data => data===(config.data||NO_DATA)));
const clearRetry = (config: AxiosRequestConfig) => {
    if(config&&config.method&&config.url){
        retriedUrls[config.method]&&retriedUrls[config.method][config.url]&&(retriedUrls[config.method][config.url] = retriedUrls[config.method][config.url].filter(data => data !== (config.data||NO_DATA)));
    }
}

const receiveResponse = (response: AxiosResponse) => {
    clearCookieBlock(response&&response.config&&response.config.url);
    const subDirectory = getThrottledSubDirectory(response&&response.config&&response.config.url);
    if(subDirectory){
        throttleCount[subDirectory] = (throttleCount[subDirectory]||1) - 1;
    }
    if(response&&response.config&&wasRetried(response.config)){
        clearRetry(response.config);
    }
    return Promise.resolve(response);
}

const receiveError = (error: AxiosError) => {
    clearCookieBlock(error&&error.config&&error.config.url);
    const subDirectory = getThrottledSubDirectory(error&&error.config&&error.config.url);
    if(subDirectory){
        throttleCount[subDirectory] = (throttleCount[subDirectory]||1) - 1;
    }
    if(error&&error.config&&wasRetried(error.config)){
        clearRetry(error.config);
    }else if(error && error.config && error.response && error.response.status === 403){
        retry(error.config);
        return axios.request(error.config);
    }
    return Promise.reject(error);
}



axios.interceptors.request.use(throttle, (error) => Promise.reject(error));
axios.interceptors.response.use(receiveResponse, receiveError);

export default axios;
