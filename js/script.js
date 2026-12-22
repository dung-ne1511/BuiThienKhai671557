
// 1. DANH SÁCH SẢN PHẨM

let sanPham = [
    {
        id: 1,
        ten: "Lót chuột Gaming 1",
        gia: 199000
    },
    {
        id: 2,
        ten: "Lót chuột Gaming 2",
        gia: 249000
    },
    {
        id: 3,
        ten: "Lót chuột Gaming 3",
        gia: 299000
    },
    {
        id: 4,
        ten: "Lót chuột Gaming 4",
        gia: 349000
    }
];


// 2. KHAI BÁO GIỎ HÀNG

let gioHang = JSON.parse(
    localStorage.getItem("gioHang")
) || [];


// 3. LƯU GIỎ HÀNG

function luuGioHang() {

    localStorage.setItem(
        "gioHang",
        JSON.stringify(gioHang)
    );

    hienThiGioHang();

}


// 4. THÊM SẢN PHẨM

function themVaoGio(id) {

    let sp = sanPham.find(
        item => item.id === id
    );

    let spTrongGio = gioHang.find(
        item => item.id === id
    );

    if (spTrongGio) {

        spTrongGio.soLuong++;

    } else {

        gioHang.push({
            id: sp.id,
            ten: sp.ten,
            gia: sp.gia,
            soLuong: 1
        });

    }

    luuGioHang();

    alert("Đã thêm sản phẩm vào giỏ hàng!");

}


// 5. HIỂN THỊ GIỎ HÀNG

function hienThiGioHang() {

    let html = "";

    let tongTien = 0;

    let tongSoLuong = 0;

    for (let i = 0; i < gioHang.length; i++) {

        let sp = gioHang[i];

        let thanhTien = sp.gia * sp.soLuong;

        tongTien += thanhTien;

        tongSoLuong += sp.soLuong;

        html += `
            <div class="gio-hang-item">

                <h3>${sp.ten}</h3>

                <p>Giá: ${sp.gia.toLocaleString("vi-VN")}đ</p>

                <button onclick="giamSoLuong(${sp.id})">-</button>

                ${sp.soLuong}

                <button onclick="tangSoLuong(${sp.id})">+</button>

                <button onclick="xoaSanPham(${sp.id})">Xóa</button>

                <p>Thành tiền: ${thanhTien.toLocaleString("vi-VN")}đ</p>

            </div>
        `;

    }

    if (gioHang.length === 0) {

        html = "<p>Giỏ hàng đang trống!</p>";

    }

    document.getElementById("danh-sach-gio-hang").innerHTML = html;

    document.getElementById("so-luong").innerHTML = tongSoLuong;

    document.getElementById("tong-tien").innerHTML =
        "Tổng tiền: " + tongTien.toLocaleString("vi-VN") + "đ";

}


// 6. TĂNG SỐ LƯỢNG

function tangSoLuong(id) {

    let sp = gioHang.find(
        item => item.id === id
    );

    sp.soLuong++;

    luuGioHang();

}


// 7. GIẢM SỐ LƯỢNG

function giamSoLuong(id) {

    let sp = gioHang.find(
        item => item.id === id
    );

    sp.soLuong--;

    if (sp.soLuong <= 0) {

        xoaSanPham(id);

    } else {

        luuGioHang();

    }

}


// 8. XÓA SẢN PHẨM

function xoaSanPham(id) {

    gioHang = gioHang.filter(
        item => item.id !== id
    );

    luuGioHang();

}


// 9. MỞ GIỎ HÀNG

function moGioHang() {

    document.getElementById("gio-hang").style.display = "block";

}


// 10. ĐÓNG GIỎ HÀNG

function dongGioHang() {

    document.getElementById("gio-hang").style.display = "none";

}


// 11. KHỞI TẠO WEBSITE

hienThiGioHang();

// 12. MỞ FORM THANH TOÁN
function moThanhToan() {
    if (gioHang.length === 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    document.getElementById("gio-hang").style.display = "none";
    document.getElementById("thanh-toan").style.display = "block";

    let tongTien = 0;

    for (let i = 0; i < gioHang.length; i++) {
        tongTien += gioHang[i].gia * gioHang[i].soLuong;
    }

    document.getElementById("tong-thanh-toan").innerHTML =
        "Tổng tiền: " + tongTien.toLocaleString("vi-VN") + "đ";
}

// 13. QUAY LẠI GIỎ HÀNG
function dongThanhToan() {
    document.getElementById("thanh-toan").style.display = "none";
    moGioHang();
}

// 14. XÁC NHẬN ĐẶT HÀNG
function datHang() {
    let hoTen = document.getElementById("ho-ten").value;
    let soDienThoai = document.getElementById("so-dien-thoai").value;
    let diaChi = document.getElementById("dia-chi").value;
    let phuongThuc = document.getElementById("phuong-thuc").value;

    if (hoTen === "" || soDienThoai === "" || diaChi === "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (!/^[0-9]{10,11}$/.test(soDienThoai)) {
        alert("Số điện thoại phải có 10 hoặc 11 chữ số!");
        return;
    }

    alert("Phương thức thanh toán: " + phuongThuc);

    gioHang = [];
    luuGioHang();

    document.getElementById("thanh-toan").style.display = "none";
    document.getElementById("thong-bao-dat-hang").style.display = "block";

    document.getElementById("ho-ten").value = "";
    document.getElementById("so-dien-thoai").value = "";
    document.getElementById("dia-chi").value = "";
}

// 15. ĐÓNG THÔNG BÁO
function dongThongBao() {
    document.getElementById("thong-bao-dat-hang").style.display = "none";
}
