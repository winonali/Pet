import svgCaptcha from 'svg-captcha';

export function generateCaptcha() {
  const captcha = svgCaptcha.create({
    size: 4,
    ignoreChars: '0oO1lIi',
    noise: 3,
    color: true,
    background: '#f0f4e8',
    width: 150,
    height: 50,
    fontSize: 45,
  });
  return {
    text: captcha.text.toLowerCase(),
    svg: captcha.data
  };
}
