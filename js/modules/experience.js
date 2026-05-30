window.ExperienceModule = {
    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = `
            <div class="glass-card">
                <div class="section-title"><i class="fas fa-rocket"></i> 硬核折腾史</div>
                <div class="timeline-item"><i class="fab fa-ubuntu"></i> 亲自部署超4种Ubuntu系系统，从零搭建MC服务器</div>
                <div class="timeline-item"><i class="fas fa-code-branch"></i> 大力支持开源社区，为Hexo Redefine主题作出个人首次贡献</div>
                <div class="timeline-item"><i class="fab fa-cloudflare"></i> 深入折腾研究Github + Cloudflare建立个人博客站</div>
                <div class="timeline-item"><i class="fas fa-gamepad"></i> 社区中帮助MC萌新解决问题</div>
                <div class="timeline-item"><i class="fas fa-quote-right"></i> "在失败中成长"</div>
            </div>
        `;
    }
};