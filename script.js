// إغلاق قائمة الموبايل بعد الضغط على أي رابط
document.querySelectorAll('#navLinks .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      var menu = document.getElementById('navLinks');
      if (menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
  
  // ============================================
  // فلتر المنيو
  // ============================================
  (function () {
    var buttons = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.menu-card');
  
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.dataset.filter;
  
        // تمييز الزر النشط
        buttons.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
  
        // إخفاء الكروت اللي مش مطابقة
        cards.forEach(function (card) {
          card.hidden = !(filter === 'all' || card.dataset.category === filter);
        });
      });
    });
  })();
  
  // ============================================
  // فورم التواصل: التحقق من المدخلات
  // ============================================
  (function () {
    var form = document.getElementById('contactForm');
    if (!form) return;
  
    var nameInput = document.getElementById('name');
    var phoneInput = document.getElementById('phone');
    var messageInput = document.getElementById('message');
    var successBox = document.getElementById('formSuccess');
  
    // يحوّل الأرقام العربية (٠١٢...) لأرقام إنجليزية
    function toLatinDigits(str) {
      return str.replace(/[٠-٩]/g, function (d) {
        return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);
      });
    }
  
    function showError(input, message) {
      input.classList.add('is-invalid');
      input.nextElementSibling.textContent = message;
    }
  
    function clearError(input) {
      input.classList.remove('is-invalid');
      input.nextElementSibling.textContent = '';
    }
  
    // كل دالة بترجّع رسالة الخطأ، أو نص فاضي لو الحقل سليم
    function checkName() {
      var value = nameInput.value.trim();
      if (value === '') return 'من فضلك اكتب اسمك.';
      if (value.length < 2) return 'الاسم لازم يكون حرفين على الأقل.';
      return '';
    }
  
    function checkPhone() {
      var value = toLatinDigits(phoneInput.value).replace(/[\s-]/g, '');
      if (value === '') return 'من فضلك اكتب رقم الموبايل.';
      // رقم موبايل مصري: 010 / 011 / 012 / 015 + 8 أرقام (مع إمكانية +20)
      if (!/^(\+?20|0)?1[0125]\d{8}$/.test(value)) {
        return 'رقم الموبايل غير صحيح، مثال: 01012345678';
      }
      return '';
    }
  
    function checkMessage() {
      var value = messageInput.value.trim();
      if (value === '') return 'من فضلك اكتب رسالتك.';
      if (value.length < 10) return 'الرسالة قصيرة، اكتب 10 حروف على الأقل.';
      return '';
    }
  
    var fields = [
      { input: nameInput, check: checkName },
      { input: phoneInput, check: checkPhone },
      { input: messageInput, check: checkMessage }
    ];
  
    // مسح الخطأ بمجرد ما المستخدم يبدأ يصحّح
    fields.forEach(function (f) {
      f.input.addEventListener('input', function () {
        clearError(f.input);
        successBox.classList.add('d-none');
      });
    });
  
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      successBox.classList.add('d-none');
  
      var firstInvalid = null;
  
      fields.forEach(function (f) {
        var error = f.check();
        if (error) {
          showError(f.input, error);
          if (!firstInvalid) firstInvalid = f.input;
        } else {
          clearError(f.input);
        }
      });
  
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
  
      // هنا مكان إرسال البيانات للسيرفر (fetch) لما يبقى عندك
      form.reset();
      successBox.classList.remove('d-none');
    });
  })();