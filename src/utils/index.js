/**
 * 防抖函数
 * @param {Function} fn 需要防抖的函数
 * @param {Number} delay 延迟时间，默认 300ms
 * @returns {Function}
 */
export const debounce = (fn, delay = 300) => {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
};

/**
 * 节流函数
 * @param {Function} fn 需要节流的函数
 * @param {Number} delay 延迟时间，默认 300ms
 * @returns {Function}
 */
export const throttle = (fn, delay = 300) => {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last > delay) {
      fn.apply(this, args);
      last = now;
    }
  };
};

/**
 * 格式化日期
 * @param {Date|String|Number} date 日期对象或时间戳
 * @param {String} format 格式化模板，例如 'YYYY-MM-DD HH:mm:ss'
 * @returns {String}
 */
export const formatDate = (date, format = 'YYYY-MM-DD') => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  
  const map = {
    'M+': d.getMonth() + 1,
    'D+': d.getDate(),
    'H+': d.getHours(),
    'm+': d.getMinutes(),
    's+': d.getSeconds(),
  };
  
  let result = format.replace(/(Y+)/i, (match) => {
    return (d.getFullYear() + '').substring(4 - match.length);
  });
  
  for (let key in map) {
    result = result.replace(new RegExp('(' + key + ')'), (match) => {
      return match.length === 1 ? map[key] : ('00' + map[key]).substring(('' + map[key]).length);
    });
  }
  
  return result;
};

/**
 * 获取静态资源URL
 * @param {String} name 资源名称
 * @returns {String}
 */
export const getAssetUrl = (name) => {
  return new URL(`../assets/${name}`, import.meta.url).href;
};