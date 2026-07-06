/**
 * 数字单位转换，最大单位为亿
 * @param {number} num - 要转换的数字
 * @param {number} decimals - 保留小数位数，默认 1
 * @returns {string} 转换后的字符串
 */
export function formatNumber(num, decimals = 1) {
  if (num === null || num === undefined || isNaN(num)) return '0';

  const absNum = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  let result = '';
  let unit = '';

  if (absNum >= 100000000) {
    result = (absNum / 100000000).toFixed(decimals);
    unit = '亿';
  } else if (absNum >= 10000) {
    result = (absNum / 10000).toFixed(decimals);
    unit = '万';
  } else {
    result = absNum.toFixed(decimals);
  }

  // 去掉多余的 .0
  result = parseFloat(result).toString();

  return sign + result + unit;
}
