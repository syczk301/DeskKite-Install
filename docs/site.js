const menu = document.querySelector('header button');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  document.querySelector('header').classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// The platform hint is only used to choose a shortcut. All builds remain available.
const agent = navigator.userAgent;
const platform = /Android/i.test(agent) ? 'android' : /Windows NT/i.test(agent) ? 'win'
  : /Macintosh/i.test(agent) && navigator.maxTouchPoints < 2 ? 'apple' : '';
if (platform) {
  const primary = document.querySelector('#primary');
  primary.href = document.querySelector('#get-' + platform).href;
  primary.querySelector('use').setAttribute('href', '#' + platform);
  primary.querySelector('span').textContent = platform === 'android' ? '下载 Android 版' : platform === 'win' ? '下载 Windows 版' : '下载 macOS 版';
  document.querySelector('#requirements').textContent = platform === 'android' ? 'Android 9 及以上 · ARM64' : platform === 'win'
    ? 'Windows x64 · 安装包未签名' : 'macOS 14 及以上 · Apple 芯片 · 未经 Apple 公证';
  const secondary = document.querySelector('#secondary');
  secondary.href = '#download';
  secondary.firstChild.textContent = '其他平台 ';
}
