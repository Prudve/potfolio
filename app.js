// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

// --- THREE.JS SPACE ENGINE GRAPHICS ---
const canvas = document.querySelector('#space-bg');
const scene = new THREE.Scene();

// Camera Setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

// Renderer Setup
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Generate Deep Space Starfield Matrix
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 3000;
const starPositions = new Float32Array(starsCount * 3);

for(let i = 0; i < starsCount * 3; i++) {
    starPositions[i] = (Math.random() - 0.5) * 20; // Spread points evenly in coordinate space
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

// Star Aesthetics Material
const starsMaterial = new THREE.PointsMaterial({
    size: 0.03,
    color: 0xffffff,
    transparent: true,
    opacity: 0.8
});

const starField = new THREE.Points(starsGeometry, starsMaterial);
scene.add(starField);

// Handle Window Screen Adaptations
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

const ring = document.querySelector('.carousel-ring');

// Link the revolution angle of the certificate module directly to your page scroll velocity
gsap.to(ring, {
    rotateY: 360, 
    scrollTrigger: {
        trigger: "#certifications",
        start: "top bottom", // Starts rotating as soon as section enters view
        end: "bottom top",   // Completes rotation as it exits
        scrub: 1             // Smoothly catches up with the user's scroll speed
    }
});

// Pause the automated base hovering spin animation when user inspects cards
ring.addEventListener('mouseenter', () => {
    ring.style.animationPlayState = 'paused';
});

ring.addEventListener('mouseleave', () => {
    ring.style.animationPlayState = 'running';
});
// Default Idle Flight Loop
function animateSpace() {
    requestAnimationFrame(animateSpace);
    starField.rotation.y += 0.0005;
    starField.rotation.x += 0.0002;
    renderer.render(scene, camera);
}
animateSpace();


// --- HIGH TIER GSAP CINEMATIC SCROLL ANIMATIONS ---

// 1. Initial Page Load Telemetry Deployment
gsap.from(".entry-anim", {
    opacity: 0,
    y: 50,
    duration: 1.5,
    ease: "power4.out",
    stagger: 0.3
});

// 2. Space Flight Warp Velocity Effect linked to Scroll Position
gsap.to(starField.position, {
    z: 10, // Pulls stars toward camera as user scrolls downwards
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5
    }
});

// 3. Staggered reveal mechanics for telemetry logs and text frames
const frames = document.querySelectorAll('.hud-frame');
frames.forEach((frame) => {
    gsap.from(frame, {
        opacity: 0,
        scale: 0.95,
        y: 40,
        duration: 1,
        scrollTrigger: {
            trigger: frame,
            start: "top 80%",
            end: "top 40%",
            scrub: true,
            toggleActions: "play none none reverse"
        }
    });
});
// Target all generated certificate plaques
const plaques = document.querySelectorAll('.cert-plaque');

plaques.forEach(plaque => {
    plaque.addEventListener('click', () => {
        // Retrieve the respective pdf file attribute assigned to the plaque
        const pdfFile = plaque.getAttribute('data-pdf');
        
        if (pdfFile) {
            // Target path assumes certificates sit in a dedicated root or asset folder
            const pdfPath = `./certificates/${pdfFile}`; 
            
            // Open the certificate smoothly in a secure secondary browser context
            window.open(pdfPath, '_blank', 'noopener,noreferrer');
        }
    });
});