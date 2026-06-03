// ── Sidebar toggle ──
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  
  sidebar.classList.toggle('collapsed');
  
  // Handle backdrop on mobile
  if (window.innerWidth <= 768) {
    if (sidebar.classList.contains('collapsed')) {
      backdrop.classList.remove('active');
    } else {
      backdrop.classList.add('active');
    }
  }
}

// ── Initialize mobile state on load ──
window.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth <= 768) {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.add('collapsed');
    }
  }
});

// ── Handle window resize ──
window.addEventListener('resize', () => {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  
  if (!sidebar || !backdrop) return;
  
  if (window.innerWidth <= 768) {
    if (!sidebar.classList.contains('collapsed')) {
      backdrop.classList.add('active');
    }
  } else {
    sidebar.classList.remove('collapsed');
    backdrop.classList.remove('active');
  }
});

// ── Active nav item ──
document.querySelectorAll('.sidenav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.sidenav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    
    // Auto-close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
      const sidebar = document.getElementById('sidebar');
      const backdrop = document.getElementById('sidebar-backdrop');
      if (sidebar) sidebar.classList.add('collapsed');
      if (backdrop) backdrop.classList.remove('active');
    }
  });
});

// ── Active module card ──
document.querySelectorAll('.module-card').forEach(card => {
  card.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.module-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });
});
