import axios from 'axios';

// 创建 axios 实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么，例如添加 token
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers['Authorization'] = `Bearer ${token}`;
    // }
    return config;
  },
  error => {
    // 对请求错误做些什么
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  response => {
    // 对响应数据做点什么
    const res = response.data;
    
    // 如果返回的 success 为 false，可以统一处理错误
    if (res && res.success === false) {
      console.error('API Error:', res.message || 'Error');
      return Promise.reject(new Error(res.message || 'Error'));
    }
    
    return res;
  },
  error => {
    // 对响应错误做点什么
    console.error('Response Error:', error);
    let message = '网络错误，请稍后重试';
    
    if (error.response) {
      switch (error.response.status) {
        case 400: message = '请求错误'; break;
        case 401: message = '未授权，请登录'; break;
        case 403: message = '拒绝访问'; break;
        case 404: message = `请求地址出错: ${error.response.config.url}`; break;
        case 408: message = '请求超时'; break;
        case 500: message = '服务器内部错误'; break;
        case 501: message = '服务未实现'; break;
        case 502: message = '网关错误'; break;
        case 503: message = '服务不可用'; break;
        case 504: message = '网关超时'; break;
        case 505: message = 'HTTP版本不受支持'; break;
        default: message = `连接错误 (${error.response.status})`;
      }
      
      // 优先使用后端返回的错误信息
      if (error.response.data && error.response.data.message) {
        message = error.response.data.message;
      }
    }
    
    return Promise.reject({ ...error, message });
  }
);

export default request;