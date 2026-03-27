import { shallowRef } from 'vue';
import request from './request';

export const siteContentState = shallowRef(null);

let siteContentPromise = null;

export const getSiteContent = async (force = false) => {
  if (siteContentState.value && !force) {
    return siteContentState.value;
  }

  if (!siteContentPromise || force) {
    siteContentPromise = request({
      url: '/content',
      method: 'get'
    }).then((response) => {
      siteContentState.value = response.data;
      return siteContentState.value;
    }).catch((error) => {
      siteContentPromise = null;
      throw error;
    });
  }

  return siteContentPromise;
};

/**
 * 获取所有产品列表
 * @returns {Promise}
 */
export const getProducts = () => {
  return request({
    url: '/products',
    method: 'get'
  });
};

/**
 * 提交联系我们表单
 * @param {Object} data 表单数据 {name, email, message}
 * @returns {Promise}
 */
export const submitContact = (data) => {
  return request({
    url: '/contact',
    method: 'post',
    data
  });
};
