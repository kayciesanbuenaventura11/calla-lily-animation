document.addEventListener('DOMContentLoaded', () => {
    const flowerGroups = document.querySelectorAll('.flower-group');
    const pollenParticles = document.querySelectorAll('.pollen');
    const spadices = document.querySelectorAll('.spadix');
    const spathes = document.querySelectorAll('.spathe');

    // ============================================
    // 1. FLOWER BREATHING ANIMATION - FIXED
    // ============================================
    flowerGroups.forEach((group, index) => {
        // Get the flower content (the inner group)
        const content = group.querySelector('.flower-content');
        if (!content) return;

        // Store the original transform (just the translation from the parent)
        // We'll apply scale to the content group, keeping the parent transform intact
        let scale = 1;
        let direction = 1;
        const speed = 0.003 + (index * 0.0003);
        const maxScale = 1.04 + (index * 0.005);
        const minScale = 0.96 - (index * 0.003);
        let rotation = 0;

        function animateFlower() {
            // Update scale with smooth breathing
            scale += direction * speed;
            
            if (scale > maxScale) direction = -1;
            if (scale < minScale) direction = 1;
            
            // Subtle rotation
            rotation = Math.sin(Date.now() / 3000 + index * 1.5) * 0.5;
            
            // Apply transform to the content group only
            // The parent group handles the translation
            content.setAttribute(
                'transform',
                `scale(${scale}) rotate(${rotation})`
            );
            
            requestAnimationFrame(animateFlower);
        }

        // Start the animation with a delay for each flower
        setTimeout(animateFlower, index * 150);
    });

    // ============================================
    // 2. SPADIX GLOW PULSE
    // ============================================
    spadices.forEach((spadix, index) => {
        let glowIntensity = 1;
        let glowDirection = 1;

        setInterval(() => {
            glowIntensity += glowDirection * 0.02;
            
            if (glowIntensity > 1.4) glowDirection = -1;
            if (glowIntensity < 0.6) glowDirection = 1;

            const glow = 15 + (glowIntensity * 25);
            spadix.style.filter = `drop-shadow(0 0 ${glow}px rgba(255, 235, 59, ${0.15 + glowIntensity * 0.2}))`;
            
        }, 50 + index * 10);
    });

    // ============================================
    // 3. POLLEN FLOATING
    // ============================================
    pollenParticles.forEach((pollen, index) => {
        const baseX = parseFloat(pollen.getAttribute('cx')) || 0;
        const baseY = parseFloat(pollen.getAttribute('cy')) || 0;
        const amplitude = 15 + Math.random() * 20;
        const speed = 0.5 + Math.random() * 1;
        const phase = Math.random() * Math.PI * 2;

        let time = 0;

        setInterval(() => {
            time += 0.02 * speed;
            const x = baseX + Math.sin(time + phase) * amplitude;
            const y = baseY + Math.cos(time * 0.7 + phase) * amplitude * 0.6;
            
            pollen.setAttribute('cx', x);
            pollen.setAttribute('cy', y);
            
            const opacity = 0.3 + Math.sin(time * 0.5 + phase) * 0.25;
            pollen.setAttribute('opacity', opacity);
            
        }, 50 + index * 20);
    });

    // ============================================
    // 4. BOUQUET SWAY - Mouse Interaction
    // ============================================
    const container = document.querySelector('.flower-container');
    const svg = document.getElementById('flowerSVG');
    let currentRotation = 0;
    let targetRotation = 0;

    document.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        
        const mouseX = (e.clientX - centerX) / rect.width;
        targetRotation = mouseX * 2;
    });

    document.addEventListener('mouseleave', () => {
        targetRotation = 0;
    });

    function swayBouquet() {
        currentRotation += (targetRotation - currentRotation) * 0.02;
        svg.style.transform = `rotate(${currentRotation}deg)`;
        svg.style.transition = 'transform 0.1s ease-out';
        requestAnimationFrame(swayBouquet);
    }
    swayBouquet();

    // ============================================
    // 5. CLICK TO BLOOM
    // ============================================
    flowerGroups.forEach((group) => {
        group.addEventListener('click', function(e) {
            const content = this.querySelector('.flower-content');
            if (!content) return;
            
            // Store current scale
            const currentScale = 1;
            
            // Bloom animation
            content.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            content.setAttribute('transform', 'scale(1.15) rotate(0)');
            
            // Glow flash
            const spathe = this.querySelector('.spathe');
            const spadix = this.querySelector('.spadix');
            
            if (spathe) {
                spathe.style.transition = 'filter 0.3s ease';
                spathe.style.filter = 'drop-shadow(0 0 60px rgba(255, 235, 59, 0.4))';
            }
            if (spadix) {
                spadix.style.transition = 'filter 0.3s ease';
                spadix.style.filter = 'drop-shadow(0 0 60px rgba(255, 235, 59, 0.6))';
            }
            
            // Reset after animation
            setTimeout(() => {
                content.style.transition = 'transform 0.8s ease-in-out';
                content.setAttribute('transform', 'scale(1) rotate(0)');
                
                if (spathe) spathe.style.filter = '';
                if (spadix) spadix.style.filter = '';
            }, 800);
            
            // Create sparkles
            createSparkles(e);
        });
    });

    // ============================================
    // 6. SPARKLE EFFECT
    // ============================================
    function createSparkles(event) {
        const svg = document.getElementById('flowerSVG');
        const rect = svg.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 600;
        const y = ((event.clientY - rect.top) / rect.height) * 800;
        
        const colors = ['#ffeb3b', '#fff9c4', '#ffd54f', '#ffffff', '#fff176'];
        
        for (let i = 0; i < 15; i++) {
            const sparkle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            const size = 2 + Math.random() * 5;
            const angle = Math.random() * Math.PI * 2;
            const distance = 40 + Math.random() * 80;
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance - 30;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            sparkle.setAttribute('cx', x);
            sparkle.setAttribute('cy', y);
            sparkle.setAttribute('r', size);
            sparkle.setAttribute('fill', color);
            sparkle.setAttribute('opacity', '1');
            sparkle.style.filter = 'drop-shadow(0 0 15px rgba(255, 235, 59, 0.8))';
            sparkle.style.pointerEvents = 'none';
            
            svg.appendChild(sparkle);
            
            const startTime = Date.now();
            const duration = 800 + Math.random() * 700;
            
            function animateSparkle() {
                const elapsed = Date.now() - startTime;
                const progress = elapsed / duration;
                
                if (progress >= 1) {
                    sparkle.remove();
                    return;
                }
                
                const cx = x + dx * progress;
                const cy = y + dy * progress - 30 * progress * progress;
                const opacity = 1 - progress;
                const scale = 1 - progress * 0.6;
                
                sparkle.setAttribute('cx', cx);
                sparkle.setAttribute('cy', cy);
                sparkle.setAttribute('opacity', opacity);
                sparkle.setAttribute('r', size * scale);
                
                requestAnimationFrame(animateSparkle);
            }
            
            setTimeout(animateSparkle, i * 40);
        }
    }

    // ============================================
    // 7. RESPONSIVE
    // ============================================
    function handleResize() {
        const width = window.innerWidth;
        const container = document.querySelector('.flower-container');
        
        if (width < 480) {
            container.style.transform = 'scale(0.6)';
        } else if (width < 640) {
            container.style.transform = 'scale(0.85)';
        } else {
            container.style.transform = 'scale(1)';
        }
        container.style.transformOrigin = 'center center';
    }
    
    window.addEventListener('resize', handleResize);
    handleResize();

    console.log('🌸 Calla Lily Bouquet - Fixed!');
    console.log('✨ Flowers now breathe in place without drifting');
});