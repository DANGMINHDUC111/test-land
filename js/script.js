// script.js

document.addEventListener('DOMContentLoaded', () => {
    /* =========================
       MODAL TOGGLE LOGIC
       ========================= */
    const modal = document.getElementById('contactModal');
    const openBtns = document.querySelectorAll('.open-modal-btn'); // Các nút mở Modal
    const closeBtn = document.getElementById('closeModalBtn');

    if (modal) {
        const closeModal = () => modal.classList.remove('active');

        // Mở Modal cho tất cả các nút
        openBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
            });
        });

        // Đóng Modal bằng nút X
        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        // Đóng Modal khi click bên ngoài khung form (vùng đen) hoặc bấm Esc
        window.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }

    /* =========================
       FORM SUBMISSION TO GOOGLE SHEETS
       ========================= */
    // Link Web App Google Apps Script nhận dữ liệu form (ghi vào Google Sheets).
    // Nếu đổi link này sang tên miền khác, nhớ thêm tên miền đó vào connect-src của thẻ Content-Security-Policy.
    const GOOGLE_SCRIPT_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwzr4vAjXv8WfPXsNZCTqGRfpcsA6D47aUNZsskxW5XepKFESZlfXyZLadg5QiHbWxk/exec';

    const form = document.getElementById('leadForm');
    if (!form) return;

    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = form.querySelector('.form-submit-btn');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Ngăn trình duyệt tự load lại trang

        // Hiển thị trạng thái đang tải
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';
        formSuccess.style.display = 'none';

        // FormData thu thập các ô có thuộc tính name (Tên, SoDienThoai, Email, Noidung, DongY)
        const formData = new FormData(form);
        formData.append('ThoiGianDongY', new Date().toISOString()); // Lưu vết thời điểm người dùng đồng ý

        // Gửi form ngầm (fire-and-forget), không chờ Google phản hồi
        fetch(GOOGLE_SCRIPT_WEB_APP_URL, {
            method: 'POST',
            body: formData,
            mode: 'no-cors'
        }).catch(() => { /* bỏ qua lỗi mạng ngầm */ });

        // Hiện thông báo thành công ngay
        form.reset();
        form.style.display = 'none';
        formSuccess.style.display = 'block';

        // Khôi phục nút
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    });
});
