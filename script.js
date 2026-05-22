// 产品数据
const products = [
    {
        id: 1,
        name: "电子元器件",
        description: "高质量的电子元器件供应"
    },
    {
        id: 2,
        name: "PCB板",
        description: "定制 PCB 板设计与制造"
    },
    {
        id: 3,
        name: "工业设备",
        description: "专业工业电子设备"
    },
    {
        id: 4,
        name: "电源模块",
        description: "稳定可靠的电源解决方案"
    }
];

// 产品类目
const categories = [
    {
        id: 1,
        name: "通讯设备",
        icon: "📱",
        description: "各类通讯电子产品"
    },
    {
        id: 2,
        name: "消费电子",
        icon: "🎮",
        description: "消费类电子产品"
    },
    {
        id: 3,
        name: "工业控制",
        icon: "🏭",
        description: "工业自动化控制系统"
    },
    {
        id: 4,
        name: "电源配件",
        icon: "🔋",
        description: "电源及相关配件"
    },
    {
        id: 5,
        name: "网络设备",
        icon: "🌐",
        description: "网络通信设备"
    },
    {
        id: 6,
        name: "测量仪器",
        icon: "📊",
        description: "精密测量仪器"
    }
];

// 页面加载时渲染产品和类目
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCategories();
    setupEventListeners();
});

// 渲染产品
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <button class="view-btn" onclick="alert('更多信息：${product.name}')">了解详情</button>
        </div>
    `).join('');
}

// 渲染类目
function renderCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card">
            <div class="category-icon" style="font-size: 2.5rem; margin-bottom: 1rem;">${category.icon}</div>
            <h3>${category.name}</h3>
            <p>${category.description}</p>
        </div>
    `).join('');
}

// 设置事件监听
function setupEventListeners() {
    // 汉堡菜单
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    // 导航链接点击
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            navMenu.style.display = 'none';
        });
    });

    // 联系表单提交
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            alert(`感谢 ${name} 的留言！我们会尽快通过 ${email} 与您联系。`);
            contactForm.reset();
        });
    }

    // CTA 按钮
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// 搜索功能
function searchProducts(keyword) {
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(keyword.toLowerCase()) ||
        p.description.toLowerCase().includes(keyword.toLowerCase())
    );
    
    const productsGrid = document.getElementById('productsGrid');
    if (filtered.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">未找到匹配的产品</p>';
    } else {
        productsGrid.innerHTML = filtered.map(product => `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <button class="view-btn" onclick="alert('更多信息：${product.name}')">了解详情</button>
            </div>
        `).join('');
    }
}