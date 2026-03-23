(() => {
    'use strict';

    const textInput = document.getElementById('text-input');
    const charsNoSpace = document.getElementById('chars-no-space');
    const charsWithSpace = document.getElementById('chars-with-space');
    const bytesEl = document.getElementById('bytes');
    const themeToggle = document.getElementById('theme-toggle');

    // 바이트 계산 (NEIS 기준)
    function calcBytes(text) {
        let bytes = 0;
        for (const char of text) {
            if (char === '\n') {
                bytes += 2;
            } else if (/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(char)) {
                bytes += 3;
            } else {
                bytes += 1;
            }
        }
        return bytes;
    }

    // 글자수 계산
    function countChars(text) {
        const withSpace = text.replace(/\n/g, '').length;
        const noSpace = text.replace(/[\s]/g, '').length;
        return { withSpace, noSpace };
    }

    // 결과 업데이트
    function update() {
        const text = textInput.value;
        const { withSpace, noSpace } = countChars(text);
        const bytes = calcBytes(text);

        charsNoSpace.textContent = noSpace.toLocaleString();
        charsWithSpace.textContent = withSpace.toLocaleString();
        bytesEl.textContent = bytes.toLocaleString();

        localStorage.setItem('neis_text', text);
    }

    // 실시간 계산
    textInput.addEventListener('input', update);

    // 테마 전환
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('neis_theme', theme);
    }

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
    });

    // 초기화
    function init() {
        const savedTheme = localStorage.getItem('neis_theme') ||
            (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        setTheme(savedTheme);

        textInput.value = localStorage.getItem('neis_text') || '';
        update();
    }

    init();
})();
