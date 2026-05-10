(function() {
    'use strict';

    // ========== 1. الساعة الحية ==========
    setInterval(() => {
        const clock = document.getElementById('liveClock');
        if (clock) clock.innerText = new Date().toLocaleTimeString() + ' UTC';
    }, 1000);

    // ========== 2. القائمة المنسدلة الثابتة (Fixed Dropdown) ==========
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown) {
        let fixedMenu = null;
        const icon = userDropdown.querySelector('.user-icon');
        if (icon) {
            const closeMenu = () => {
                if (fixedMenu) {
                    fixedMenu.remove();
                    fixedMenu = null;
                    document.removeEventListener('click', closeMenu);
                }
            };
            const openMenu = (e) => {
                e.stopPropagation();
                if (fixedMenu) {
                    closeMenu();
                    return;
                }
                const originalMenu = userDropdown.querySelector('.dropdown-menu');
                if (!originalMenu) return;
                fixedMenu = originalMenu.cloneNode(true);
                fixedMenu.classList.add('fixed-dropdown');
                document.body.appendChild(fixedMenu);
                const rect = icon.getBoundingClientRect();
                const menuWidth = fixedMenu.offsetWidth;
                let leftPos = rect.right - menuWidth;
                if (leftPos < 10) leftPos = rect.left;
                if (leftPos + menuWidth > window.innerWidth - 10) {
                    leftPos = window.innerWidth - menuWidth - 10;
                }
                fixedMenu.style.left = leftPos + 'px';
                fixedMenu.style.top = (rect.bottom + 8) + 'px';
                setTimeout(() => {
                    document.addEventListener('click', closeMenu);
                }, 0);
            };
            userDropdown.onclick = openMenu;
        }
    }

    // ========== 3. طي القائمة الجانبية ==========
    const sidebar = document.getElementById('mainSidebar');
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
    }

    // ========== 4. الرسم البياني (Chart.js) ==========
    const chartCanvas = document.getElementById('productChart');
    if (chartCanvas && window.catStatsData) {
        new Chart(chartCanvas, {
            type: 'doughnut',
            data: {
                labels: ['cPanels', 'Mailers', 'Shells', 'SMTPs'],
                datasets: [{
                    data: [
                        window.catStatsData.cPanels || 0,
                        window.catStatsData.Webmails || 0,
                        window.catStatsData.Shells || 0,
                        window.catStatsData.SMTPs || 0
                    ],
                    backgroundColor: ['#00ccff', '#ff6600', '#ffcc00', '#ff3b5c'],
                    borderWidth: 0,
                    borderRadius: 8,
                    hoverOffset: 15
                }]
            },
            options: {
                cutout: '70%',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0c1120',
                        titleColor: '#ffaa66',
                        bodyColor: '#f0f3fa',
                        borderColor: '#ff6600',
                        borderWidth: 1,
                        callbacks: {
                            label: (tooltipItem) => {
                                const val = tooltipItem.raw;
                                const total = [
                                    window.catStatsData.cPanels || 0,
                                    window.catStatsData.Webmails || 0,
                                    window.catStatsData.Shells || 0,
                                    window.catStatsData.SMTPs || 0
                                ].reduce((a, b) => a + b, 0);
                                const pct = total > 0 ? ((val / total) * 100).toFixed(1) : 0;
                                return `${tooltipItem.label}: ${val} (${pct}%)`;
                            }
                        }
                    }
                }
            }
        });
    }
})();
