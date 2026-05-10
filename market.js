(function() {
    'use strict';
    setInterval(() => {
        const clock = document.getElementById('liveClock');
        if (clock) clock.innerText = new Date().toLocaleTimeString() + ' UTC';
    }, 1000);
    // القائمة المنسدلة (نفس الدالة السابقة)
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown) {
        let fixedMenu = null;
        const icon = userDropdown.querySelector('.user-icon');
        if (icon) {
            const closeMenu = () => { if (fixedMenu) { fixedMenu.remove(); fixedMenu = null; document.removeEventListener('click', closeMenu); } };
            const openMenu = (e) => {
                e.stopPropagation();
                if (fixedMenu) { closeMenu(); return; }
                const originalMenu = userDropdown.querySelector('.dropdown-menu');
                if (!originalMenu) return;
                fixedMenu = originalMenu.cloneNode(true);
                fixedMenu.classList.add('fixed-dropdown');
                document.body.appendChild(fixedMenu);
                const rect = icon.getBoundingClientRect();
                const menuWidth = fixedMenu.offsetWidth;
                let leftPos = rect.right - menuWidth;
                if (leftPos < 10) leftPos = rect.left;
                if (leftPos + menuWidth > window.innerWidth - 10) leftPos = window.innerWidth - menuWidth - 10;
                fixedMenu.style.left = leftPos + 'px';
                fixedMenu.style.top = (rect.bottom + 8) + 'px';
                setTimeout(() => document.addEventListener('click', closeMenu), 0);
            };
            userDropdown.onclick = openMenu;
        }
    }
    // طي القائمة الجانبية
    const sidebar = document.getElementById('mainSidebar');
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    if (toggleBtn && sidebar) toggleBtn.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
    // أكورديون الأقسام
    const headers = document.querySelectorAll('.sidebar-section-header');
    headers.forEach(header => {
        const section = header.dataset.section;
        const container = document.querySelector(`.sidebar-section-items[data-section="${section}"]`);
        if (container) {
            container.style.maxHeight = container.scrollHeight + 'px';
            header.addEventListener('click', (e) => {
                e.preventDefault();
                header.classList.toggle('collapsed');
                container.style.maxHeight = header.classList.contains('collapsed') ? '0' : container.scrollHeight + 'px';
            });
        }
    });
    // الفلاتر
    const locInp = document.getElementById('locIn');
    const hostInp = document.getElementById('hostFilter');
    const vendorInp = document.getElementById('vendorFilter');
    const tableRows = document.querySelectorAll('#rows-stream tr');
    if (locInp && tableRows.length) {
        const applyFilters = () => {
            const loc = locInp.value.toLowerCase();
            const host = hostInp ? hostInp.value.toLowerCase() : '';
            const vendor = vendorInp ? vendorInp.value.toLowerCase() : '';
            tableRows.forEach(row => {
                const text = row.innerText.toLowerCase();
                const vendorAttr = (row.dataset.vendor || '').toLowerCase();
                const show = (loc === '' || text.includes(loc)) && (host === '' || text.includes(host)) && (vendor === '' || vendorAttr.includes(vendor));
                row.style.display = show ? '' : 'none';
            });
        };
        locInp.onkeyup = applyFilters;
        if (hostInp) hostInp.onkeyup = applyFilters;
        if (vendorInp) vendorInp.onkeyup = applyFilters;
    }
    // الشراء
    window.runPurchase = async function(id) {
        const { isConfirmed } = await Swal.fire({
            title: 'AUTHORIZE PURCHASE',
            text: 'Funds will be deducted from your vault.',
            icon: 'warning',
            background: '#0c1120', color: '#fff', confirmButtonColor: '#ff6600', showCancelButton: true
        });
        if (isConfirmed) {
            try {
                const res = await fetch('/buy/' + id, { method: 'POST', headers: { 'X-CSRF-TOKEN': window.csrfToken, 'Accept': 'application/json' } });
                const data = await res.json();
                if (data.success) {
                    await Swal.fire({ title: 'ACCESS GRANTED', html: `<pre style="background:#000;padding:15px;border-radius:12px;color:#00d4aa;">${escapeHtml(data.data)}</pre>`, background: '#070a12', color: '#fff' });
                    location.reload();
                } else Swal.fire('DENIED', data.message, 'error');
            } catch(e) { Swal.fire('ERROR', 'Network error', 'error'); }
        }
    };
    function escapeHtml(str) { if (!str) return ''; return str.replace(/[&<>]/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;' }[m])); }
})();
