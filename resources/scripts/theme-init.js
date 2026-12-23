    (function () {
      var stored = null;
      // 键名带版本：默认主题由暗改亮时作废旧偏好，让老访客也落到新默认
      try { stored = localStorage.getItem('theme-v2'); } catch (e) { /* storage unavailable */ }
      var theme = stored === 'dark' ? 'dark' : 'light'; // 默认亮色；暗色必须也打上 dark 类，
      // 否则 theme.js 的 current() 认不出暗色偏好，会回退成亮色（刷新后暗色丢失）
      document.documentElement.classList.add(theme);
    })();
  
