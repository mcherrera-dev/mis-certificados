// Datos de los certificados
const certificates = [
    {
        id: 1,
        title: "Desarrollo Web Full Stack",
        issuer: "Coursera",
        date: "Junio 2023",
        description: "Certificación completa en desarrollo web full stack, incluyendo tecnologías frontend y backend, bases de datos y despliegue de aplicaciones.",
        tags: ["tecnologia", "desarrollo"],
        category: "tecnologia",
        icon: "fas fa-laptop-code"
    },
    {
        id: 2,
        title: "Diseño UX/UI Avanzado",
        issuer: "Google",
        date: "Marzo 2023",
        description: "Curso avanzado de diseño de experiencia de usuario e interfaz de usuario, incluyendo investigación, prototipado y pruebas de usabilidad.",
        tags: ["diseño", "ux", "ui"],
        category: "diseño",
        icon: "fas fa-palette"
    },
    {
        id: 3,
        title: "JavaScript Moderno ES6+",
        issuer: "Udemy",
        date: "Enero 2023",
        description: "Dominio de las características modernas de JavaScript, incluyendo ES6+, promesas, async/await y patrones de diseño.",
        tags: ["tecnologia", "desarrollo"],
        category: "tecnologia",
        icon: "fab fa-js-square"
    },
    {
        id: 4,
        title: "Inglés Profesional C1",
        issuer: "Cambridge University",
        date: "Diciembre 2022",
        description: "Certificación de nivel C1 (Avanzado) de inglés según el Marco Común Europeo de Referencia para las lenguas.",
        tags: ["idiomas", "inglés"],
        category: "idiomas",
        icon: "fas fa-language"
    },
    {
        id: 5,
        title: "Gestión de Proyectos Ágiles",
        issuer: "Scrum.org",
        date: "Octubre 2022",
        description: "Certificación en metodologías ágiles y Scrum para la gestión eficiente de proyectos de desarrollo de software.",
        tags: ["negocios", "gestión"],
        category: "negocios",
        icon: "fas fa-tasks"
    },
    {
        id: 6,
        title: "React.js Avanzado",
        issuer: "Meta",
        date: "Agosto 2022",
        description: "Curso avanzado de React.js que cubre hooks, context API, renderizado del lado del servidor y patrones avanzados.",
        tags: ["tecnologia", "desarrollo"],
        category: "desarrollo",
        icon: "fab fa-react"
    },
    {
        id: 7,
        title: "Diseño Gráfico Digital",
        issuer: "Adobe",
        date: "Mayo 2022",
        description: "Certificación en herramientas de diseño gráfico digital, incluyendo Photoshop, Illustrator y After Effects.",
        tags: ["diseño", "gráfico"],
        category: "diseño",
        icon: "fas fa-paint-brush"
    },
    {
        id: 8,
        title: "Análisis de Datos con Python",
        issuer: "IBM",
        date: "Febrero 2022",
        description: "Especialización en análisis de datos utilizando Python, pandas, numpy y visualización con matplotlib y seaborn.",
        tags: ["tecnologia", "datos"],
        category: "tecnologia",
        icon: "fas fa-chart-line"
    }
];

// Elementos del DOM
const certificatesContainer = document.getElementById('certificates-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('certificate-modal');
const closeModal = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');
const certificateCount = document.getElementById('certificate-count');
const currentYear = document.getElementById('current-year');

// Estado de filtro activo
let activeFilter = 'all';

// Inicializar la página
function init() {
    // Establecer el año actual
    currentYear.textContent = new Date().getFullYear();
    
    // Mostrar todos los certificados
    displayCertificates(certificates);
    
    // Agregar eventos a los botones de filtro
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase activa de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase activa al botón clickeado
            button.classList.add('active');
            
            // Actualizar filtro activo
            activeFilter = button.getAttribute('data-filter');
            
            // Filtrar certificados
            filterCertificates(activeFilter);
        });
    });
    
    // Cerrar modal al hacer clic en la X
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Cerrar modal al hacer clic fuera del contenido
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Mostrar certificados en el grid
function displayCertificates(certificatesToShow) {
    certificatesContainer.innerHTML = '';
    certificateCount.textContent = certificatesToShow.length;
    
    certificatesToShow.forEach(cert => {
        const card = document.createElement('div');
        card.className = 'certificate-card';
        card.dataset.id = cert.id;
        card.dataset.category = cert.category;
        
        card.innerHTML = `
            <div class="certificate-img">
                <i class="${cert.icon}"></i>
            </div>
            <div class="certificate-info">
                <h3 class="certificate-title">${cert.title}</h3>
                <div class="certificate-issuer">
                    <i class="fas fa-building"></i>
                    ${cert.issuer}
                </div>
                <div class="certificate-date">
                    <i class="far fa-calendar-alt"></i>
                    ${cert.date}
                </div>
                <div class="certificate-tags">
                    ${cert.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        
        // Agregar evento para abrir modal
        card.addEventListener('click', () => openCertificateModal(cert));
        
        certificatesContainer.appendChild(card);
    });
}

// Filtrar certificados por categoría
function filterCertificates(filter) {
    if (filter === 'all') {
        displayCertificates(certificates);
    } else {
        const filteredCertificates = certificates.filter(cert => 
            cert.category === filter || cert.tags.includes(filter)
        );
        displayCertificates(filteredCertificates);
    }
}

// Abrir modal con detalles del certificado
function openCertificateModal(certificate) {
    modalBody.innerHTML = `
        <div class="modal-img">
            <i class="${certificate.icon}" style="font-size: 6rem; color: #4a6491;"></i>
        </div>
        <h2 class="modal-title">${certificate.title}</h2>
        <div class="modal-details">
            <div class="detail-item">
                <span class="detail-label">Institución</span>
                <span>${certificate.issuer}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Fecha de emisión</span>
                <span>${certificate.date}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Categoría</span>
                <span>${certificate.category.charAt(0).toUpperCase() + certificate.category.slice(1)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">ID de certificado</span>
                <span>#${certificate.id.toString().padStart(3, '0')}</span>
            </div>
        </div>
        <div class="modal-description">
            <p>${certificate.description}</p>
        </div>
        <div class="certificate-tags" style="margin-top: 20px;">
            ${certificate.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
    `;
    
    modal.style.display = 'flex';
}

// Inicializar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', init);