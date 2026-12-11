// =========================================================
// Better Call Jie Mi - Project Milestone 7
// 打字效果（Typed.js）+ 滚动动画（AOS）
// =========================================================

// 用户在系统里设置了"减少动态效果"时，就不播放动画
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 首页标题打字效果 ----------
// 只有首页有 #typed-text，其他页面会跳过
var typedText = document.getElementById("typed-text");

if (typedText && !reduceMotion) {
    // 先清空原来的文字，再交给 Typed.js 一个字一个字打出来
    typedText.textContent = "";

    new Typed("#typed-text", {
        strings: [
            "Weird problem?",
            "DMV problem?",
            "Car trouble?",
            "Weird problem? Better Call Jie Mi."
        ],
        typeSpeed: 45,
        backSpeed: 20,
        backDelay: 700,
        loop: false,
        // 打完最后一句后把光标去掉
        onComplete: function (self) {
            self.cursor.remove();
        }
    });
}

// ---------- 滚动动画 ----------
// once: true 表示每块内容只在第一次滚到时播放一次
AOS.init({
    duration: 700,
    once: true,
    offset: 80,
    disable: reduceMotion
});

// AOS 启动成功后才加上这个 class，styles.css 里靠它判断要不要隐藏内容
document.documentElement.classList.add("aos-ready");
