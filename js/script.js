// Footer year (present on every page)
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Admission enquiry form -> opens WhatsApp (form exists only on the home page)
var enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var form = e.currentTarget;
    if (!form.reportValidity()) return;
    var value = function (id) { return document.getElementById(id).value.trim(); };
    var enquiry = [
      'New Enquiry - VIDYARTHI EDUCATION',
      'Student name: ' + value('student'),
      'Parent name: ' + (value('parent') || 'Not provided'),
      'Mobile number: ' + value('phone'),
      'Current class: ' + value('class'),
      'Interested course: ' + value('course'),
      'Question: ' + (value('message') || 'Not provided')
    ].join('\n');
    var whatsappUrl = 'https://wa.me/919336654100?text=' + encodeURIComponent(enquiry);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}