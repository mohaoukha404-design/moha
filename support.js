(function() {
    'use strict';

    // ساعة حية
    setInterval(() => {
        const clock = document.getElementById('liveClock');
        if (clock) clock.innerText = new Date().toLocaleTimeString() + ' UTC';
    }, 1000);

    // ========== القائمة المنسدلة للمستخدم (حل fixed) ==========
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown) {
        let fixedMenu = null;
        const icon = userDropdown.querySelector('.user-icon');
        if (!icon) return;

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

    // ========== طي القائمة الجانبية ==========
    const sidebar = document.getElementById('mainSidebar');
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
    }
})();
