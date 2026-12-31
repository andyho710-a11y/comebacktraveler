export const groupBuy = {
  name: '重來好物｜高雄團購',
  pageUrl: 'https://comebacktraveler.com/group-buy',
  status: 'prelaunch',
  product: '年節綜合堅果禮盒',
  goal: 20,
  // Only set these after the new community is created and its invite URL verified.
  facebookUrl: 'https://www.facebook.com/groups/1921211652344000/',
  lineUrl: '',
  email: 'andyho710@gmail.com',
} as const;

export function interestMailto(quantity = 1) {
  const count = Math.max(1, Math.min(20, Math.trunc(quantity) || 1));
  const subject = '重來好物｜堅果禮盒試團意向';
  const body = `您好，我想了解年節綜合堅果禮盒。\n意向數量：${count} 盒\n偏好取貨區域：\n\n我了解這是意向調查，非正式訂單，暫不需付款。`;
  return `mailto:${groupBuy.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
