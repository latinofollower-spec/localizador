/* 1. Carrusel con Fondo Movible */
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval = setInterval(siguienteSlide, 5500);

function cambiarSlide(index) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  clearInterval(slideInterval);
  slideInterval = setInterval(siguienteSlide, 5500);
}

function siguienteSlide() {
  const next = (currentSlide + 1) % slides.length;
  cambiarSlide(next);
}

/* 2. Revelar correo en el Footer */
function revelarCorreo() {
  const btn = document.getElementById('btnEmail');
  btn.outerHTML = '<a href="mailto:fernandezsurubileandro@gmail.com" style="color: #3b82f6; text-decoration: none;">fernandezsurubileandro@gmail.com</a>';
}

/* 3. Registro de Solicitudes */
const form = document.getElementById('formSolicitud');
const listaTickets = document.getElementById('listaTickets');
const mensajeExito = document.getElementById('mensajeExito');
const selectSistema = document.getElementById('tipoSistema');

let solicitudes = JSON.parse(localStorage.getItem('lfstech_requests_v2')) || [
  {
    codigo: 'LFS-2084',
    nombre: 'Marcus Vance',
    empresa: 'Vance Logistics',
    sistema: 'Cloud POS & Inventory System',
    fecha: 'Nov 26, 2026'
  }
];

function renderizarTickets() {
  listaTickets.innerHTML = '';
  solicitudes.forEach(item => {
    const div = document.createElement('div');
    div.className = 'ticket-item';
    div.innerHTML = `
      <div class="ticket-header">
        <span>#${item.codigo} — ${item.empresa}</span>
        <span class="ticket-status">Submitted</span>
      </div>
      <div><strong>Contact:</strong> ${item.nombre}</div>
      <div><strong>System:</strong> ${item.sistema}</div>
      <div class="ticket-date">Date: ${item.fecha}</div>
    `;
    listaTickets.appendChild(div);
  });
}

function seleccionarServicio(nombreSistema) {
  selectSistema.value = nombreSistema;
  document.getElementById('contact-request').scrollIntoView({ behavior: 'smooth' });
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const codigoGenerado = 'LFS-' + Math.floor(1000 + Math.random() * 9000);
  const nuevaSolicitud = {
    codigo: codigoGenerado,
    nombre: document.getElementById('nombre').value.trim(),
    empresa: document.getElementById('empresa').value.trim(),
    correo: document.getElementById('correo').value.trim(),
    sistema: selectSistema.value,
    detalles: document.getElementById('detalles').value.trim(),
    fecha: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
  };

  solicitudes.unshift(nuevaSolicitud);
  localStorage.setItem('lfstech_requests_v2', JSON.stringify(solicitudes));
  renderizarTickets();
  form.reset();

  mensajeExito.style.display = 'block';
  mensajeExito.innerHTML = `Request <strong>#${codigoGenerado}</strong> registered with LFS Tech Group LLC. Our engineering team will review your scope and respond via email from <strong>fernandezsurubileandro@gmail.com</strong>.`;
});

renderizarTickets();

/* 4. Documentos Legales Amplios y Profesionales en Nueva Pestaña */
const documentosLegales = {
  privacy: {
    titulo: 'Privacy Policy',
    actualizacion: 'November 26, 2026',
    contenido: `
      <h2>1. Introduction</h2>
      <p>At <strong>LFS Tech Group LLC</strong> ("LFS Tech Group LLC", "we", "us", or "our"), registered in the State of Wyoming, United States, we respect your privacy and are committed to protecting your personal and corporate data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>lfstechgroup.com</strong> (the "Service") or submit project requests.</p>

      <h2>2. Information We Collect</h2>
      <p>We may collect several types of information from and about users of our website, including:</p>
      <ul>
        <li>Personal and business identifiers such as full name, company name, email address, phone number, and postal/billing address.</li>
        <li>Project specifications, technical requirements, and documentation provided in contact forms or service registration portals.</li>
        <li>Usage data including browsing actions, referral URLs, session duration, and interaction patterns.</li>
        <li>Device and connection information including IP address, browser type, and operating system.</li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <p>We use the information we collect for legitimate business and contractual purposes, including to:</p>
      <ul>
        <li>Provide, architect, develop, maintain, and improve our custom web systems and digital services.</li>
        <li>Process, evaluate, and fulfill your service requests, quotes, and billing invoices.</li>
        <li>Communicate with you regarding project milestones, technical support, updates, and service notices.</li>
        <li>Analyze usage patterns to optimize website security and user experience.</li>
        <li>Protect against unauthorized access, fraud, and illegal activity.</li>
      </ul>

      <h2>4. How We Share Your Information</h2>
      <p>We do not sell, rent, or trade your personal information. We may share your information only with:</p>
      <ul>
        <li>Authorized cloud infrastructure, hosting, and payment processing service providers who perform services on our behalf under strict confidentiality agreements.</li>
        <li>Business partners with your explicit consent as necessary to deliver the specific software integrations you requested.</li>
        <li>Legal or regulatory authorities when required by applicable U.S. federal or Wyoming state law, subpoena, or to protect our legal rights.</li>
      </ul>

      <h2>5. Data Security &amp; Retention</h2>
      <p>We implement industry-standard administrative, technical, and physical safeguards designed to protect your information from unauthorized access or disclosure. We retain client records only for as long as necessary to fulfill the purposes outlined in this policy and comply with legal, accounting, or reporting obligations.</p>

      <h2>6. Your Privacy Rights &amp; Contact</h2>
      <p>Depending on your jurisdiction, you may request access to, correction of, or deletion of your personal data held by us. To exercise these rights, contact our Data Protection Officer at <strong>fernandezsurubileandro@gmail.com</strong> or by mail at <strong>30 N Gould St Ste R, Sheridan, Wyoming, 82801, United States</strong>.</p>
    `
  },
  terms: {
    titulo: 'Terms of Service',
    actualizacion: 'November 26, 2026',
    contenido: `
      <h2>1. Agreement to Terms</h2>
      <p>These Terms of Service ("Terms") constitute a legally binding agreement between you ("Client", "User", or "you") and <strong>LFS Tech Group LLC</strong> ("Company", "we", "us", or "our"), located at 30 N Gould St Ste R, Sheridan, Wyoming, 82801, United States, governing your access to and use of <strong>lfstechgroup.com</strong> and all custom web development, software engineering, and digital solutions provided by us.</p>

      <h2>2. Scope of Services</h2>
      <p>LFS Tech Group LLC provides custom web application development, corporate websites, point-of-sale (POS) and inventory systems, booking portals, and digital marketing infrastructure. Specific deliverables, technical specifications, timelines, and pricing are defined in the approved Project Proposal or Statement of Work (SOW) issued following your request registration.</p>

      <h2>3. Client Responsibilities</h2>
      <p>To ensure timely delivery of your web system, you agree to:</p>
      <ul>
        <li>Provide accurate, complete, and lawful business information, branding assets, and technical requirements.</li>
        <li>Review deliverables and provide written feedback within the agreed milestone review windows.</li>
        <li>Ensure that all content, trademarks, and data supplied to us do not infringe upon third-party intellectual property rights.</li>
      </ul>

      <h2>4. Fees, Invoicing &amp; Payment Terms</h2>
      <p>All fees are quoted in United States Dollars (USD) unless otherwise specified in writing. Projects may require an initial deposit prior to development kickoff, with remaining balances due upon milestone completion or final deployment. Recurring maintenance or hosting subscriptions are billed in advance according to the selected billing cycle.</p>

      <h2>5. Intellectual Property Rights</h2>
      <p>Upon full payment of all applicable fees, LFS Tech Group LLC assigns to the Client ownership of the custom front-end design and bespoke business logic developed exclusively for the Client's project. LFS Tech Group LLC retains ownership of pre-existing proprietary frameworks, reusable code libraries, and general development methodologies.</p>

      <h2>6. Limitation of Liability</h2>
      <p>To the maximum extent permitted by applicable law, LFS Tech Group LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business interruption, arising out of or related to your use of our services. Our total cumulative liability shall not exceed the total fees paid by you to LFS Tech Group LLC during the three (3) months preceding the claim.</p>

      <h2>7. Governing Law &amp; Dispute Resolution</h2>
      <p>These Terms shall be governed by and construed in accordance with the laws of the <strong>State of Wyoming, United States</strong>, without regard to its conflict of law provisions. Any dispute arising under these Terms shall be resolved exclusively in the state or federal courts located in Sheridan County, Wyoming.</p>
    `
  },
  refund: {
    titulo: 'Refund &amp; Cancellation Policy',
    actualizacion: 'November 26, 2026',
    contenido: `
      <h2>1. Overview</h2>
      <p>At <strong>LFS Tech Group LLC</strong>, we strive to ensure complete client satisfaction with our custom web systems and digital services. This Refund &amp; Cancellation Policy outlines when and how you may cancel a service or request a refund for purchases made through <strong>lfstechgroup.com</strong>.</p>

      <h2>2. Service Cancellation</h2>
      <p>For ongoing maintenance plans, cloud hosting, and recurring subscriptions:</p>
      <ul>
        <li>Cancellations must be submitted in writing through our website request form or via email to <strong>fernandezsurubileandro@gmail.com</strong>.</li>
        <li>Cancellation requests must be received at least <strong>7 business days</strong> prior to the next billing cycle to avoid renewal charges.</li>
        <li>Any cancellation received after this window may apply to the subsequent billing period.</li>
        <li>Upon cancellation, access to active subscription services will remain available through the end of the current paid billing period.</li>
      </ul>

      <h2>3. Eligibility for Refunds</h2>
      <p>You may be eligible for a full or partial refund under the following circumstances:</p>
      <ul>
        <li>The delivered service materially differs from the approved written specifications agreed upon prior to project kickoff.</li>
        <li>Documented technical issues directly attributable to LFS Tech Group LLC prevented you from accessing or operating the deployed system and were not resolved within a reasonable cure period.</li>
        <li>You were billed in error more than once for the same invoice or service.</li>
        <li>For standard recurring subscription plans, new clients may cancel within the first <strong>14 calendar days</strong> of initial activation for a full refund, provided no custom development hours have been expended.</li>
      </ul>

      <h2>4. Refund Request Process</h2>
      <p>To request a refund, please follow these steps:</p>
      <ol>
        <li>Contact our billing and support team via our website contact portal or at <strong>fernandezsurubileandro@gmail.com</strong>.</li>
        <li>Include your invoice/ticket reference number, purchase date, company name, and a detailed explanation of the reason for your request.</li>
        <li>We will review your submission and respond within <strong>3 business days</strong>.</li>
        <li>If approved, refunds are processed within <strong>5 to 7 business days</strong> and issued to the original payment method whenever possible.</li>
      </ol>

      <h2>5. Non-Refundable Items &amp; Services</h2>
      <p>The following items are non-refundable once initiated or delivered: third-party domain registrations, SSL certificates, paid third-party API/software licenses purchased on your behalf, and completed custom software engineering milestones already approved by the Client.</p>
    `
  },
  cookies: {
    titulo: 'Cookies &amp; Local Storage Policy',
    actualizacion: 'November 26, 2026',
    contenido: `
      <h2>1. What Are Cookies and Local Storage?</h2>
      <p>When you visit <strong>lfstechgroup.com</strong>, operated by <strong>LFS Tech Group LLC</strong>, we use browser cookies and local storage technologies to ensure proper website functionality, preserve your registered request tickets during your session, and analyze site performance.</p>

      <h2>2. Types of Technologies We Use</h2>
      <ul>
        <li><strong>Strictly Necessary Storage:</strong> Essential for form submission integrity, security verification, and displaying your submitted request log locally.</li>
        <li><strong>Performance &amp; Analytics Cookies:</strong> Help us understand visitor traffic, page load performance, and navigation paths so we can improve our digital experience.</li>
        <li><strong>Preference Storage:</strong> Remembers your selected service options and interface preferences.</li>
      </ul>

      <h2>3. Managing Your Browser Preferences</h2>
      <p>You can control, block, or clear cookies and local storage data at any time through your web browser settings. Please note that disabling essential storage may affect certain interactive features of our request registration portal.</p>

      <h2>4. Contact Us</h2>
      <p>If you have questions regarding our use of cookies, please contact <strong>fernandezsurubileandro@gmail.com</strong>.</p>
    `
  },
  disclaimer: {
    titulo: 'Legal Disclaimer',
    actualizacion: 'November 26, 2026',
    contenido: `
      <h2>1. General Information Disclaimer</h2>
      <p>The information, pricing estimates, and technical descriptions provided on <strong>lfstechgroup.com</strong> by <strong>LFS Tech Group LLC</strong> are for general informational purposes only. While we strive to keep all information accurate and up to date, final project pricing and delivery schedules depend on the specific technical requirements confirmed in your formal Statement of Work.</p>

      <h2>2. No Guaranteed Business Outcomes</h2>
      <p>While our custom web systems and digital solutions are engineered to optimize operations and support online growth, LFS Tech Group LLC makes no guarantees regarding specific revenue figures, search engine rankings, or third-party platform approvals, as these depend on market conditions and client execution.</p>

      <h2>3. Third-Party Services &amp; Links</h2>
      <p>Our web systems may integrate with third-party hosting providers, payment gateways, or external APIs. LFS Tech Group LLC is not responsible for the availability, uptime, or policy changes of independent third-party platforms.</p>

      <h2>4. Corporate Identification</h2>
      <p><strong>LFS Tech Group LLC</strong><br />30 N Gould St Ste R, Sheridan, Wyoming, 82801, United States<br />Email: fernandezsurubileandro@gmail.com</p>
    `
  }
};

function abrirDocumentoLegal(tipo) {
  const doc = documentosLegales[tipo];
  if (!doc) return;

  const nuevaPestana = window.open('', '_blank');
  if (!nuevaPestana) {
    alert('Por favor permite las ventanas emergentes (pop-ups) para abrir el documento legal en una nueva pestaña.');
    return;
  }

  nuevaPestana.document.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${doc.titulo} | LFS Tech Group LLC</title>
      <style>
        body {
          background-color: #0b0d12;
          color: #e5e7eb;
          font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          line-height: 1.75;
          margin: 0;
          padding: 0;
        }
        .top-bar {
          background: #07080b;
          border-bottom: 1px solid #1f2430;
          padding: 1rem 8%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .brand {
          font-weight: 800;
          font-size: 1.3rem;
          color: #ffffff;
          text-decoration: none;
        }
        .close-btn {
          background: #e14b46;
          color: #ffffff;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }
        .container {
          max-width: 880px;
          margin: 3rem auto;
          padding: 0 6% 4rem;
        }
        h1 {
          font-size: 2.3rem;
          color: #ffffff;
          margin-bottom: 0.4rem;
        }
        .updated {
          color: #9ca3af;
          font-size: 0.92rem;
          margin-bottom: 2.5rem;
          display: block;
        }
        h2 {
          font-size: 1.3rem;
          color: #ffffff;
          margin-top: 2rem;
          margin-bottom: 0.7rem;
        }
        p {
          color: #d1d5db;
          margin-bottom: 1rem;
        }
        ul, ol {
          color: #d1d5db;
          margin-left: 1.5rem;
          margin-bottom: 1.2rem;
        }
        li {
          margin-bottom: 0.45rem;
        }
        .legal-footer {
          margin-top: 3.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid #1f2430;
          color: #9ca3af;
          font-size: 0.88rem;
        }
      </style>
    </head>
    <body>
      <div class="top-bar">
        <span class="brand">LfsTechGroup™</span>
        <button class="close-btn" onclick="window.close()">Close Tab</button>
      </div>
      <div class="container">
        <h1>${doc.titulo}</h1>
        <span class="updated">Last Updated: ${doc.actualizacion}</span>
        ${doc.contenido}
        <div class="legal-footer">
          <strong>LFS Tech Group LLC</strong> • 30 N Gould St Ste R, Sheridan, Wyoming, 82801, United States<br />
          Official Contact: fernandezsurubileandro@gmail.com • Domain: lfstechgroup.com
        </div>
      </div>
    </body>
    </html>
  `);
  nuevaPestana.document.close();
}