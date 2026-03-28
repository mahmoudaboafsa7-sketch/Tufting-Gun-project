function createStars() {
    const container = document.getElementById('stars-container');
    const starCount = window.innerWidth < 768 ? 300 : 420;
    const starColors = ['#fff', '#00bfff', '#8a2be2', '#3498db', '#9b59b6']; 

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        
        const size = Math.random() * 6 + 'px';
        star.style.width = size;
        star.style.height = size;
        
        
        star.style.top = Math.random() * 100 + 'vh';
        star.style.left = Math.random() * 100 + 'vw';
        
       
        const colorIndex = Math.floor(Math.random() * starColors.length);
        star.style.backgroundColor = starColors[colorIndex];
        
      
        const duration = Math.random() * 3 + 2 + 's';
        star.style.setProperty('--duration', duration);
        
        container.appendChild(star);
    }
}

window.onload = createStars;


window.addEventListener('resize', () => {
    const container = document.getElementById('stars-container');
    container.innerHTML = '';
    createStars(); 
});