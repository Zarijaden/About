// 全局配置
const CONFIG = {
    QQ_NUMBER: '3698845827',
    BILI_UID: '3493135097269095',
    WECHAT_ID: 'Zhi_MC',
    GITHUB_API_URL: 'https://api.github.com/users/Zarijaden/repos?sort=updated&per_page=100',
    GITHUB_HOMEPAGE: '// config/config.js - 精简版配置
window.APP_CONFIG = {
    // ========== 基础信息 ==========
    QQ_NUMBER: '3698845827',
    WECHAT_ID: 'Zhi_MC',
    
    // ========== GitHub配置 ==========
    GITHUB_API_URL: 'https://api.github.com/users/Zarijaden/repos?sort=updated&per_page=100',
    GITHUB_HOMEPAGE: 'https://github.com/Zarijaden',
    
    // ========== 项目配置 ==========
    CONFIG_JSON_URL: './config.json',
    
    // ========== QQ空间（联系模块用） ==========
    QQ_ZONE_URL: 'https://user.qzone.qq.com/'
};',
    QQ_ZONE_URL: 'https://user.qzone.qq.com/',
    BILI_SPACE_URL: 'https://space.bilibili.com/3493135097269095',
    BILI_USER_API: 'https://api.bilibili.com/x/space/acc/info?mid=3493135097269095',
    
    // CORS 代理（可选，如不需要可设为空字符串）
    CORS_PROXY: 'https://cors-anywhere.herokuapp.com/',
    
    // 内置 BV 号列表（在此处添加/删除，无需修改其他文件）
    BUILTIN_BV_LIST: [

    ],
    
    // 板块列表（按顺序显示，在此处添加新板块）
    MODULES: [
        { id: 'profile', name: '主页', icon: 'fas fa-user-astronaut' },
        { id: 'skills', name: '技能', icon: 'fas fa-laptop-code' },
        { id: 'identity', name: '身份', icon: 'fas fa-id-card' },
        { id: 'experience', name: '经历', icon: 'fas fa-history' },
        { id: 'github', name: '仓库', icon: 'fab fa-github' },
        { id: 'contact', name: '联系', icon: 'fas fa-address-card' }
    ]
};