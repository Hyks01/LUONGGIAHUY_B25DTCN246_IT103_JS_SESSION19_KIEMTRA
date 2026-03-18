// Danh sách liên hệ ban đầu
let contactList = [
  {
    fullName: 'Nguyễn Văn An',
    phoneNum: '0901234567',
    emailAddr: 'nguyenvanan@email.com'
  },
  {
    fullName: 'Hoàng Văn Em',
    phoneNum: '0945678901',
    emailAddr: 'hoangvanem@email.com'
  },
  {
    fullName: 'Trần Thị Bình',
    phoneNum: '0912345678',
    emailAddr: 'tranthibinh@email.com'
  },
  {
    fullName: 'Phạm Thị Dung',
    phoneNum: '0934567890',
    emailAddr: 'phamthidung@email.com'
  },
  {
    fullName: 'Lê Văn Cường',
    phoneNum: '0923456789',
    emailAddr: 'levancuong@email.com'
  }
];

// Lưu vị trí liên hệ đang được chỉnh sửa (null = không có)
let currentEditIdx = null;

// Đặt lại form về trạng thái ban đầu
function clearForm() {
  document.getElementById('contact-form').reset();
  currentEditIdx = null;
  document.querySelector('.btn-add').textContent = 'Thêm';
}

// Kiểm tra tính hợp lệ của dữ liệu nhập vào
function validateData(fullName, phone, email, isNew) {
  // Kiểm tra họ tên
  if (!fullName || fullName.trim() === '') {
    alert('Họ tên không được để trống!');
    return false;
  }

  if (fullName.trim().length < 2) {
    alert('Họ tên phải có ít nhất 2 ký tự!');
    return false;
  }

  // Regex chỉ cho phép chữ cái, khoảng trắng và dấu tiếng Việt
  const namePattern = /^[a-zA-ZÀ-ỹ\s]+$/;
  if (!namePattern.test(fullName.trim())) {
    alert('Họ tên không được chứa số hoặc ký tự đặc biệt!');
    return false;
  }

  // Kiểm tra số điện thoại
  if (!phone || phone.trim() === '') {
    alert('Số điện thoại không được để trống!');
    return false;
  }

  // Regex: 0 + 9 chữ số HOẶC +84 + 9 chữ số
  const phonePattern = /^(0[0-9]{9}|\+84[0-9]{9})$/;
  if (!phonePattern.test(phone.trim())) {
    alert('Số điện thoại không hợp lệ! Vui lòng nhập số điện thoại 10 chữ số (bắt đầu bằng 0) hoặc định dạng quốc tế (+84...)');
    return false;
  }

  // Kiểm tra email
  if (!email || email.trim() === '') {
    alert('Email không được để trống!');
    return false;
  }

  // Regex kiểm tra định dạng email cơ bản
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    alert('Email không hợp lệ!');
    return false;
  }

  // Kiểm tra email trùng lặp (chỉ khi thêm mới)
  if (isNew) {
    const isDupe = contactList.some(
      item => item.emailAddr.toLowerCase() === email.trim().toLowerCase()
    );
    if (isDupe) {
      alert('Email đã tồn tại trong danh bạ!');
      return false;
    }
  }

  return true;
}

// Tạo một hàng (tr) trong bảng cho một liên hệ
function buildRow(entry, pos) {
  const newRow = document.createElement('tr');

  // Cột STT
  const sttCell = document.createElement('td');
  sttCell.textContent = pos + 1;

  // Cột họ tên
  const nameCell = document.createElement('td');
  nameCell.textContent = entry.fullName;

  // Cột số điện thoại
  const phoneCell = document.createElement('td');
  phoneCell.textContent = entry.phoneNum;

  // Cột email
  const emailCell = document.createElement('td');
  emailCell.textContent = entry.emailAddr;

  // Cột hành động: nút Sửa và Xóa
  const actionCell = document.createElement('td');
  const btnGroup = document.createElement('div');
  btnGroup.classList.add('action-buttons');

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Sửa';
  editBtn.classList.add('btn-edit');
  editBtn.addEventListener('click', function () {
    startEdit(pos);
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Xóa';
  deleteBtn.classList.add('btn-delete');
  deleteBtn.addEventListener('click', function () {
    removeContact(pos);
  });

  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(deleteBtn);
  actionCell.appendChild(btnGroup);

  newRow.appendChild(sttCell);
  newRow.appendChild(nameCell);
  newRow.appendChild(phoneCell);
  newRow.appendChild(emailCell);
  newRow.appendChild(actionCell);

  return newRow;
}

// Xóa liên hệ theo vị trí trong mảng
function removeContact(pos) {
  if (confirm('Bạn có chắc chắn muốn xóa liên hệ này?')) {
    contactList.splice(pos, 1);

    // Nếu đang sửa liên hệ vừa xóa thì reset form
    if (currentEditIdx === pos) {
      clearForm();
    }

    refreshTable();
    alert('Xóa liên hệ thành công!');
  }
}

// Render toàn bộ bảng danh sách liên hệ
function refreshTable() {
  const tableBody = document.getElementById('contact-tbody');
  tableBody.innerHTML = '';

  // Hiển thị trạng thái trống nếu chưa có liên hệ
  if (contactList.length === 0) {
    const emptyRow = document.createElement('tr');
    const emptyCell = document.createElement('td');
    emptyCell.colSpan = 5;
    emptyCell.innerHTML = '<div class="empty-state"><p>Chưa có liên hệ nào. Hãy thêm liên hệ mới!</p></div>';
    emptyRow.appendChild(emptyCell);
    tableBody.appendChild(emptyRow);
    return;
  }

  contactList.forEach(function (item, idx) {
    const row = buildRow(item, idx);
    tableBody.appendChild(row);
  });
}

// Điền dữ liệu liên hệ vào form để chỉnh sửa
function startEdit(pos) {
  const targetItem = contactList[pos];

  document.getElementById('contact-name').value = targetItem.fullName;
  document.getElementById('contact-phone').value = targetItem.phoneNum;
  document.getElementById('contact-email').value = targetItem.emailAddr;

  currentEditIdx = pos;

  // Đổi text nút thành "Cập nhật"
  const submitBtn = document.querySelector('.btn-add');
  submitBtn.textContent = 'Cập nhật';

  document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' });
}

// Lắng nghe sự kiện submit form (thêm mới hoặc cập nhật)
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault(); // Ngăn form reload trang

  const inputName = document.getElementById('contact-name').value.trim();
  const inputPhone = document.getElementById('contact-phone').value.trim();
  const inputEmail = document.getElementById('contact-email').value.trim();

  if (currentEditIdx !== null) {
    // --- Chế độ cập nhật ---
    if (!validateData(inputName, inputPhone, inputEmail, false)) {
      return;
    }

    contactList[currentEditIdx] = {
      fullName: inputName,
      phoneNum: inputPhone,
      emailAddr: inputEmail
    };

    clearForm();
    refreshTable();
    alert('Cập nhật liên hệ thành công!');
  } else {
    // --- Chế độ thêm mới ---
    if (!validateData(inputName, inputPhone, inputEmail, true)) {
      return;
    }

    contactList.push({
      fullName: inputName,
      phoneNum: inputPhone,
      emailAddr: inputEmail
    });

    clearForm();
    refreshTable();
    alert('Thêm liên hệ thành công!');
  }
});

// Hiển thị bảng khi tải trang
refreshTable();
