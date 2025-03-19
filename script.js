document.addEventListener('DOMContentLoaded', () => {
    const cardPackage = document.querySelector('.card-package');
    let isDragging = false;
    let previousMousePosition = {
        x: 0,
        y: 0
    };
    let rotation = {
        x: 0,
        y: 0
    };

    // Initialize the rotation
    updateRotation();

    // Event listeners for mouse/touch interaction
    cardPackage.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);
    
    // Touch support
    cardPackage.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);

    function startDrag(e) {
        isDragging = true;
        cardPackage.style.transition = 'none';
        cardPackage.style.cursor = 'grabbing';
        
        previousMousePosition = {
            x: e.clientX,
            y: e.clientY
        };
        
        e.preventDefault();
    }

    function drag(e) {
        if (isDragging) {
            const deltaMove = {
                x: e.clientX - previousMousePosition.x,
                y: e.clientY - previousMousePosition.y
            };
            
            rotation.y += deltaMove.x * 0.5;
            rotation.x -= deltaMove.y * 0.5;
            
            // Limit rotation to prevent flipping too far
            rotation.x = Math.max(-30, Math.min(30, rotation.x));
            
            updateRotation();
            
            previousMousePosition = {
                x: e.clientX,
                y: e.clientY
            };
        }
    }

    function stopDrag() {
        isDragging = false;
        cardPackage.style.cursor = 'grab';
    }

    function updateRotation() {
        cardPackage.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`;
    }

    // Touch event handlers
    function handleTouchStart(e) {
        if (e.touches.length === 1) {
            e.preventDefault();
            isDragging = true;
            cardPackage.style.transition = 'none';
            
            previousMousePosition = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY
            };
        }
    }

    function handleTouchMove(e) {
        if (isDragging && e.touches.length === 1) {
            e.preventDefault();
            
            const deltaMove = {
                x: e.touches[0].clientX - previousMousePosition.x,
                y: e.touches[0].clientY - previousMousePosition.y
            };
            
            rotation.y += deltaMove.x * 0.5;
            rotation.x -= deltaMove.y * 0.5;
            
            // Limit rotation to prevent flipping too far
            rotation.x = Math.max(-30, Math.min(30, rotation.x));
            
            updateRotation();
            
            previousMousePosition = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY
            };
        }
    }

    function handleTouchEnd() {
        isDragging = false;
    }
});