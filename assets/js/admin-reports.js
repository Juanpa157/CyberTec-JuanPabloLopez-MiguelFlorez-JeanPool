/* ===== CyberTec Admin • Reports JS ===== */

// Función simple de toast
function toast(message) {
  const n = document.createElement('div');
  n.className = 'ct-toast';
  n.textContent = message;
  document.body.appendChild(n);
  setTimeout(() => { 
    if (n && n.parentNode) n.parentNode.removeChild(n); 
  }, 2500);
}

// Event listeners cuando carga la página
document.addEventListener('DOMContentLoaded', () => {
  
  // Botón de generar nuevo reporte
  const generateBtn = document.getElementById('generateReport');
  if (generateBtn) {
    generateBtn.addEventListener('click', () => {
      toast('➕ Abriendo generador de reportes...');
    });
  }

  // Botón de limpiar historial
  const clearBtn = document.getElementById('clearHistory');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      toast('🗑️ Historial limpiado (demo)');
    });
  }

  // Todos los botones con data-toast
  const toastButtons = document.querySelectorAll('[data-toast]');
  toastButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      toast(btn.getAttribute('data-toast'));
    });
  });

  // Toggle de tema oscuro/claro
  const themeToggle = document.getElementById('toggleTheme');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = document.documentElement.classList.toggle('theme-light');
      toast(isLight ? '🌞 Tema claro activado' : '🌙 Tema oscuro activado');
    });
  }

  // Animación simple de entrada para las tarjetas
  const reportCards = document.querySelectorAll('.report-card');
  reportCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'all 0.4s ease';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    }, index * 100);
  });

  // Animación para items recientes
  const recentItems = document.querySelectorAll('.recent-item');
  recentItems.forEach((item, index) => {
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateX(-20px)';
      item.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
      }, 50);
    }, index * 80);
  });

  // Mensaje de bienvenida
  setTimeout(() => {
    toast('📊 Centro de reportes cargado correctamente');
  }, 500);
});