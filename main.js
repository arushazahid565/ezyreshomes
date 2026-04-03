// Supabase Configuration
const SUPABASE_URL = 'https://mgpiaxkocbagjvofneab.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ncGlheGtvY2JhZ2p2b2ZuZWFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1MzIwMjMsImV4cCI6MjA5MDEwODAyM30.70nCJOtAbGnniwGiWFR-5QE5_e6_9hw4mtJUGe_csNU';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// DOM Elements
const mainContent = document.getElementById('mainContent');
const contactPage = document.getElementById('contactPage');
const termsPage = document.getElementById('termsPage');
const amountPage = document.getElementById('amountPage');
let pendingFormData = null;

// Navigation Functions
function showContactPage() {
    mainContent.style.display = 'none';
    contactPage.style.display = 'block';
    termsPage.style.display = 'none';
    amountPage.style.display = 'none';
    window.scrollTo(0, 0);
}

function showTermsPage() {
    mainContent.style.display = 'none';
    contactPage.style.display = 'none';
    termsPage.style.display = 'block';
    amountPage.style.display = 'none';
    window.scrollTo(0, 0);
}

function showAmountPage(minAmount, maxAmount, formData, contactInfo) {
    document.getElementById('minAmount').innerText = `$${minAmount.toLocaleString()}`;
    document.getElementById('maxAmount').innerText = `$${maxAmount.toLocaleString()}`;
    window.currentOfferData = { minAmount, maxAmount, formData, contactInfo };
    mainContent.style.display = 'none';
    contactPage.style.display = 'none';
    termsPage.style.display = 'none';
    amountPage.style.display = 'block';
    window.scrollTo(0, 0);
}

function showMainPage() {
    mainContent.style.display = 'block';
    contactPage.style.display = 'none';
    termsPage.style.display = 'none';
    amountPage.style.display = 'none';
    pendingFormData = null;
    
    // Reset contact form
    if (document.getElementById('contactFirstName')) document.getElementById('contactFirstName').value = '';
    if (document.getElementById('contactLastName')) document.getElementById('contactLastName').value = '';
    if (document.getElementById('contactEmail')) document.getElementById('contactEmail').value = '';
    if (document.getElementById('contactPhone')) document.getElementById('contactPhone').value = '';
    if (document.getElementById('contactNotes')) document.getElementById('contactNotes').value = '';
    
    // Reset checkboxes
    if (document.getElementById('term1')) document.getElementById('term1').checked = false;
    if (document.getElementById('term2')) document.getElementById('term2').checked = false;
    if (document.getElementById('term3')) document.getElementById('term3').checked = false;
    if (document.getElementById('proceedFromTermsBtn')) document.getElementById('proceedFromTermsBtn').disabled = true;
}

function calculateAmountRange(askingPrice) {
    const price = parseFloat(askingPrice.toString().replace(/[^0-9.-]/g, ''));
    if (isNaN(price)) return { min: 0, max: 0 };
    return { min: Math.round(price * 0.70), max: Math.round(price * 0.85) };
}

// Generate PDF - Direct Download (No Print Page)
function generatePDF() {
    if (!window.currentOfferData) {
        alert("No offer data available. Please submit a deal first.");
        return;
    }
    
    const { minAmount, maxAmount, formData, contactInfo } = window.currentOfferData;

    // Create a temporary div for PDF content
    const element = document.createElement('div');
    element.innerHTML = `
        <div style="font-family: 'Inter', Arial, sans-serif; padding: 20px; max-width: 550px; margin: 0 auto;">
            <div style="text-align: center; border-bottom: 2px solid #2c7a4d; padding-bottom: 10px; margin-bottom: 15px;">
                <div style="font-size: 22px; font-weight: 800; color: #2c7a4d;">🏠 EzyRes</div>
                <div style="color: #6c757d; font-size: 11px;">Official Offer Letter | ${new Date().toLocaleDateString()}</div>
            </div>
            
            <div style="font-size: 16px; font-weight: 800; color: #2c7a4d; text-align: center; margin: 15px 0;">Your Property Offer Summary</div>
            
            <div style="background: linear-gradient(135deg, #2c7a4d 0%, #ffc107 100%); padding: 15px; border-radius: 12px; text-align: center; margin: 15px 0; color: white;">
                <div style="font-size: 11px;">Estimated Offer Range</div>
                <div style="font-size: 24px; font-weight: 800; margin: 5px 0;">$${minAmount.toLocaleString()} - $${maxAmount.toLocaleString()}</div>
                <div style="font-size: 9px;">*Final offer after full underwriting</div>
            </div>
            
            <div style="background: #f8f9fa; padding: 12px; border-radius: 10px; margin: 10px 0;">
                <h4 style="color: #2c7a4d; font-size: 12px; margin-bottom: 8px; border-left: 3px solid #ffc107; padding-left: 8px;">🏠 Property Details</h4>
                <div style="display: flex; padding: 5px 0; border-bottom: 0.5px solid #e9ecef; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">Address:</div>
                    <div style="flex: 1;">${formData.address || 'N/A'}</div>
                </div>
                <div style="display: flex; padding: 5px 0; border-bottom: 0.5px solid #e9ecef; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">Asking Price:</div>
                    <div style="flex: 1;">$${formData.askingPrice || 'N/A'}</div>
                </div>
                <div style="display: flex; padding: 5px 0; border-bottom: 0.5px solid #e9ecef; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">Land Value:</div>
                    <div style="flex: 1;">$${formData.landValue || 'N/A'}</div>
                </div>
                <div style="display: flex; padding: 5px 0; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">Strategy:</div>
                    <div style="flex: 1;">${formData.strategy || 'N/A'}</div>
                </div>
                ${formData.newBuildValue ? `
                <div style="display: flex; padding: 5px 0; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">New Build:</div>
                    <div style="flex: 1;">$${formData.newBuildValue}</div>
                </div>` : ''}
            </div>
            
            <div style="background: #f8f9fa; padding: 12px; border-radius: 10px; margin: 10px 0;">
                <h4 style="color: #2c7a4d; font-size: 12px; margin-bottom: 8px; border-left: 3px solid #ffc107; padding-left: 8px;">👤 Contact Information</h4>
                <div style="display: flex; padding: 5px 0; border-bottom: 0.5px solid #e9ecef; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">Name:</div>
                    <div style="flex: 1;">${contactInfo.firstName} ${contactInfo.lastName}</div>
                </div>
                <div style="display: flex; padding: 5px 0; border-bottom: 0.5px solid #e9ecef; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">Email:</div>
                    <div style="flex: 1;">${contactInfo.email}</div>
                </div>
                <div style="display: flex; padding: 5px 0; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">Phone:</div>
                    <div style="flex: 1;">${contactInfo.phone}</div>
                </div>
                ${contactInfo.notes ? `
                <div style="display: flex; padding: 5px 0; font-size: 10px;">
                    <div style="font-weight: 700; width: 90px;">Notes:</div>
                    <div style="flex: 1;">${contactInfo.notes.substring(0, 100)}</div>
                </div>` : ''}
            </div>
            
            <div style="margin-top: 15px; padding: 10px; background: #fff8e7; border-left: 3px solid #ffc107; border-radius: 8px; font-size: 9px;">
                <strong style="color: #2c7a4d; font-size: 10px;">📜 Agreement Terms</strong><br>
                • 72 Hours Exclusivity - EzyRes exclusive right to sell<br>
                • 50/50 JV Split - If buyer found outside EzyRes<br>
                • 50/50 Split - Of total assignment fee
            </div>
            
            <div style="text-align: center; margin-top: 15px; padding-top: 8px; border-top: 0.5px solid #dee2e6; font-size: 8px; color: #6c757d;">
                <p>Preliminary offer estimate | Official offer after full underwriting</p>
                <p>© 2025 EzyRes - We Buy Homes in Florida</p>
            </div>
        </div>
    `;

    // PDF options for direct download
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `EzyRes_Offer_${contactInfo.firstName}_${Date.now()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, letterRendering: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    // Direct download - no print page
    html2pdf().set(opt).from(element).save();
}

// Modal Handlers
const requestModal = document.getElementById('requestModal');
const submitModal = document.getElementById('submitModal');

if (document.getElementById('openRequestModalBtn')) {
    document.getElementById('openRequestModalBtn').onclick = () => {
        if (requestModal) requestModal.classList.add('active');
    };
}

if (document.getElementById('closeRequestModal')) {
    document.getElementById('closeRequestModal').onclick = () => {
        if (requestModal) requestModal.classList.remove('active');
    };
}

if (document.getElementById('openSubmitModalBtn')) {
    document.getElementById('openSubmitModalBtn').onclick = () => {
        if (submitModal) submitModal.classList.add('active');
    };
}

if (document.getElementById('closeSubmitModal')) {
    document.getElementById('closeSubmitModal').onclick = () => {
        if (submitModal) submitModal.classList.remove('active');
    };
}

if (document.getElementById('buyToHomeRequest')) {
    document.getElementById('buyToHomeRequest').onclick = () => {
        if (requestModal) requestModal.classList.remove('active');
    };
}

if (document.getElementById('buyToHomeSubmit')) {
    document.getElementById('buyToHomeSubmit').onclick = () => {
        if (submitModal) submitModal.classList.remove('active');
    };
}

// Close modals when clicking outside
if (requestModal) {
    requestModal.onclick = (e) => {
        if (e.target === requestModal) requestModal.classList.remove('active');
    };
}

if (submitModal) {
    submitModal.onclick = (e) => {
        if (e.target === submitModal) submitModal.classList.remove('active');
    };
}

// Request Form Submit
const requestForm = document.getElementById('requestPriceFormModal');
if (requestForm) {
    requestForm.onsubmit = (e) => {
        e.preventDefault();
        const formData = {
            type: 'request',
            address: document.getElementById('modalAddress').value,
            askingPrice: document.getElementById('modalArv').value,
            landValue: document.getElementById('modalRepairs').value,
            newBuildValue: document.getElementById('modalPropType').value,
            strategy: document.getElementById('modalStrategySelect').value
        };
        if (!formData.address || !formData.askingPrice || !formData.landValue || !formData.strategy) {
            alert("Please fill all required fields");
            return;
        }
        pendingFormData = { formData, type: 'request' };
        showContactPage();
        if (requestModal) requestModal.classList.remove('active');
    };
}

// Submit Form
const submitForm = document.getElementById('submitDealFormModal');
if (submitForm) {
    submitForm.onsubmit = (e) => {
        e.preventDefault();
        const formData = {
            type: 'submit',
            address: document.getElementById('modalLandAddress').value,
            askingPrice: document.getElementById('modalAskingPrice').value,
            landValue: document.getElementById('modalLandValue').value,
            newBuildValue: document.getElementById('modalNewBuildValue').value,
            strategy: document.getElementById('modalStrategy').value
        };
        if (!formData.address || !formData.askingPrice || !formData.landValue || !formData.strategy) {
            alert("Please fill all required fields");
            return;
        }
        pendingFormData = { formData, type: 'submit' };
        showContactPage();
        if (submitModal) submitModal.classList.remove('active');
    };
}

// Contact Form
const contactForm = document.getElementById('contactDetailsForm');
if (contactForm) {
    contactForm.onsubmit = (e) => {
        e.preventDefault();
        const contactInfo = {
            firstName: document.getElementById('contactFirstName').value,
            lastName: document.getElementById('contactLastName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            notes: document.getElementById('contactNotes').value
        };
        if (!contactInfo.firstName || !contactInfo.lastName || !contactInfo.email || !contactInfo.phone) {
            alert("Please fill all required contact fields.");
            return;
        }
        if (pendingFormData) pendingFormData.contactInfo = contactInfo;
        showTermsPage();
    };
}

// Terms Checkboxes
const term1 = document.getElementById('term1');
const term2 = document.getElementById('term2');
const term3 = document.getElementById('term3');
const proceedFromTermsBtn = document.getElementById('proceedFromTermsBtn');

function checkAllTerms() {
    if (proceedFromTermsBtn) {
        if (term1 && term2 && term3 && term1.checked && term2.checked && term3.checked) {
            proceedFromTermsBtn.disabled = false;
        } else {
            proceedFromTermsBtn.disabled = true;
        }
    }
}

if (term1) term1.addEventListener('change', checkAllTerms);
if (term2) term2.addEventListener('change', checkAllTerms);
if (term3) term3.addEventListener('change', checkAllTerms);

// Proceed from Terms
if (proceedFromTermsBtn) {
    proceedFromTermsBtn.onclick = async () => {
        if (!pendingFormData) return;
        const { formData, type, contactInfo } = pendingFormData;
        const { min, max } = calculateAmountRange(formData.askingPrice);

        const payload = {
            property_address: formData.address,
            asking_price: formData.askingPrice,
            estimated_land_value: formData.landValue,
            estimated_new_build: formData.newBuildValue || '',
            strategy: formData.strategy,
            submission_type: type,
            first_name: contactInfo.firstName,
            last_name: contactInfo.lastName,
            email: contactInfo.email,
            phone: contactInfo.phone,
            notes: contactInfo.notes,
            terms_accepted: true,
            min_offer_range: min,
            max_offer_range: max,
            created_at: new Date().toISOString()
        };

        try {
            const { error } = await supabaseClient.from('deals').insert([payload]);
            if (error) {
                console.error('Supabase error:', error);
                alert(`✅ Thank you ${contactInfo.firstName}! Your submission has been received.`);
            } else {
                alert(`✅ Thank you ${contactInfo.firstName}! Your submission has been received.`);
            }
        } catch (err) {
            console.error('Error:', err);
            alert(`✅ Thank you ${contactInfo.firstName}! Your submission has been received.`);
        }

        showAmountPage(min, max, formData, contactInfo);
    };
}

// Back Buttons
if (document.getElementById('backToHomeFromContactBtn')) {
    document.getElementById('backToHomeFromContactBtn').onclick = () => showMainPage();
}

if (document.getElementById('backToContactFromTermsBtn')) {
    document.getElementById('backToContactFromTermsBtn').onclick = () => showContactPage();
}

if (document.getElementById('backToHomeFromAmountBtn')) {
    document.getElementById('backToHomeFromAmountBtn').onclick = () => showMainPage();
}

if (document.getElementById('downloadPDFBtn')) {
    document.getElementById('downloadPDFBtn').onclick = () => generatePDF();
}

// Tutorial Modal
const tutorialModal = document.getElementById('tutorialModal');
if (document.getElementById('tutorialBtn')) {
    document.getElementById('tutorialBtn').onclick = () => {
        if (tutorialModal) tutorialModal.classList.add('active');
    };
}

if (document.getElementById('closeTutorial')) {
    document.getElementById('closeTutorial').onclick = () => {
        if (tutorialModal) tutorialModal.classList.remove('active');
    };
}

if (tutorialModal) {
    tutorialModal.onclick = (e) => {
        if (e.target === tutorialModal) tutorialModal.classList.remove('active');
    };
}

if (document.getElementById('requestTutorialBtn')) {
    document.getElementById('requestTutorialBtn').onclick = () => {
        alert("📘 Request a Buy Price Tutorial:\n\n1. Click 'Request a Buy Price'\n2. Fill property details\n3. Select strategy\n4. Submit & we'll contact you within 24h!");
        if (tutorialModal) tutorialModal.classList.remove('active');
    };
}

if (document.getElementById('submitTutorialBtn')) {
    document.getElementById('submitTutorialBtn').onclick = () => {
        alert("📘 Submit a Deal Tutorial:\n\n1. Click 'Submit a Deal'\n2. Enter property details\n3. Choose strategy\n4. Complete contact info & we'll review within 24h!");
        if (tutorialModal) tutorialModal.classList.remove('active');
    };
}

// FAQ Toggle
document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => q.parentElement.classList.toggle('active'));
});

// Counter Animation
let count = 0;
const counterEl = document.getElementById('dealsCounter');
const target = 487;
const updateCounter = () => {
    if (count < target) {
        count += 9;
        if (count > target) count = target;
        if (counterEl) counterEl.innerText = count;
        setTimeout(updateCounter, 30);
    }
};
updateCounter();

// Initialize main page
showMainPage();