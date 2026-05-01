document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('particles');
    
    function createBubble() {
        const b = document.createElement('div');
        b.classList.add('particle');
        b.style.left = Math.random() * 100 + 'vw';
        
        const isDeep = document.body.classList.contains('part2-body');
        const size = isDeep ? (Math.random() * 3 + 1) : (Math.random() * 10 + 5);
        const speed = isDeep ? (Math.random() * 10 + 10) : (Math.random() * 5 + 5);
        
        b.style.width = b.style.height = size + 'px';
        b.style.animationDuration = speed + 's';
        
        container.appendChild(b);
        setTimeout(() => b.remove(), speed * 1000);
    }
    
    setInterval(createBubble, 300);
});