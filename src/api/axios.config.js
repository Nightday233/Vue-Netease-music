// axios.config.js
import axios from 'axios';
import { ElMessage } from 'element-plus';

// 1. 创建 axios 实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api', // 从环境变量读取，或直接写死
  timeout: 15000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json;charset=utf-8',
  },
});

// 2. 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么（例如加 token）
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 可在这里添加 loading 控制
    // loadingInstance = ElLoading.service({ fullscreen: true })

    return config;
  },
  (error) => {
    // 请求错误处理
    console.error('请求错误：', error);
    return Promise.reject(error);
  }
);

// 3. 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 关闭 loading（如果有）
    // if (loadingInstance) loadingInstance.close()

    const res = response.data;

    // 根据后端约定统一判断业务状态码
    // 假设后端返回格式：{ code: 0, data: {}, message: '' }
    if (res.code !== undefined && res.code !== 0) {
      // 业务错误
      ElMessage.error(res.message || '请求失败');
      return Promise.reject(new Error(res.message || 'Error'));
    }

    // 成功返回数据
    return res;
  },
  (error) => {
    // 关闭 loading（如果有）
    // if (loadingInstance) loadingInstance.close()

    // HTTP 状态码错误统一处理
    if (error.response) {
      const { status } = error.response;
      switch (status) {
        case 400:
          ElMessage.error('请求参数错误');
          break;
        case 401:
          ElMessage.error('登录已过期，请重新登录');
          // 跳转登录页
          // router.push('/login')
          break;
        case 403:
          ElMessage.error('没有权限访问');
          break;
        case 404:
          ElMessage.error('请求资源不存在');
          break;
        case 500:
          ElMessage.error('服务器内部错误');
          break;
        default:
          ElMessage.error(`请求异常 (${status})`);
      }
    } else if (error.request) {
      // 请求已发出但没有收到响应
      ElMessage.error('网络异常，请检查网络连接');
    } else {
      // 请求配置出错
      ElMessage.error('请求配置错误');
    }

    return Promise.reject(error);
  }
);

// 4. 导出实例
export default service;
