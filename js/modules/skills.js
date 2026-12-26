window.SkillsModule = {
    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = `
            <div class="glass-card">
                <div class="section-title"><i class="fas fa-crown"></i> 爱好 & 技术栈</div>
                <div class="badge-group">
                    <div class="skill-badge" data-url="https://www.python.org/"><i class="fab fa-python"></i> Python / 自动化</div>
                    <div class="skill-badge" data-url="https://developer.mozilla.org/zh-CN/docs/Web/HTML"><i class="fab fa-html5"></i> HTML · 网页设计</div>
                    <div class="skill-badge" data-url="https://developer.mozilla.org/zh-CN/docs/Web/JavaScript"><i class="fab fa-js"></i> JavaScript / 前端魔法</div>
                </div>
                <div style="margin-top: 24px;"><p><i class="fas fa-tools"></i> ps: 略懂一二，并不精通</p></div>
            </div>
        `;
        // 绑定跳转
        container.querySelectorAll('.skill-badge[data-url]').forEach(el => {
            el.addEventListener('click', (e) => { e.stopPropagation(); window.open(el.getAttribute('data-url'), '_blank'); });
        });
    }
};
