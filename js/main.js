import { NhanVien } from "../model/NhanVien.js";

window.getdataNhanVien = async () => {
    let res = await axios.get(`https://svcy.myclass.vn/api/QuanLyNhanVienApi/LayDanhSachNhanVien`);

    console.log(res.data);

    let html = '';
    for (let nv of res.data) {
        html += `<tr>
            <td>${nv.maNhanVien}</td>
            <td>${nv.tenNhanVien}</td>
            <td>${nv.chucVu}</td>
            <td>${nv.heSoChucVu}</td>
            <td>${nv.luongCoBan}</td>
            <td>${nv.soGioLamTrongThang}</td>
            <td>
                <button class="btn btn-danger mx-2" onclick="xoaNhanVienApi('${nv.maNhanVien}')">Xóa</button>
                <button class="btn btn-primary mx-2" onclick="chinhSuaNhanVien('${nv.maNhanVien}')">Sửa</button>
            </td>
        </tr>`
    };
    document.querySelector('.table-body').innerHTML = html;

}

getdataNhanVien();



//------------ post ------------------
window.themNhanVienApi = async (nvPost) => {
    let res = await axios.post(`https://svcy.myclass.vn/api/QuanLyNhanVienApi/ThemNhanVien`, nvPost);

    console.log(res.data);

    getdataNhanVien();
}

document.querySelector('.btn-success').onclick = async (e) => {
    e.preventDefault();
    const maNhanVien = document.querySelector('#maNhanVien').value;
    const tenNhanVien = document.querySelector('#tenNhanVien').value;
    const selectChucVu = document.querySelector('select#chucVu');
    const chucVu = selectChucVu.options[selectChucVu.selectedIndex].text;
    const heSoChucVu = document.querySelector('#heSoChucVu').value;
    const luongCoBan = document.querySelector('#luongCoBan').value;
    const soGioLamTrongThang = document.querySelector('#soGioLamTrongThang').value;

    const nvPost = {
        maNhanVien: maNhanVien,
        tenNhanVien: tenNhanVien,
        chucVu: chucVu,
        heSoChucVu: Number(heSoChucVu),
        luongCoBan: Number(luongCoBan),
        soGioLamTrongThang: Number(soGioLamTrongThang)
    };

    console.log('Test dữ liệu', nvPost);
    await window.themNhanVienApi(nvPost);
}


//------------delete-----------------
window.xoaNhanVienApi = async (maNV) => {
    try {
        let res = await axios.delete(
            `https://svcy.myclass.vn/api/QuanLyNhanVienApi/XoaNhanVien?maSinhVien=${maNV}`
        );
        console.log("Kết quả xóa:", res.data);
        await window.getdataNhanVien();
    } catch (error) {
        console.error("Lỗi khi xóa nhân viên:", error);
        alert("Không thể xóa nhân viên này. Vui lòng kiểm tra lại!");
    }
};

//----------------update ----------------------
window.chinhSuaNhanVien = async (maNV) => {
    try {
        let res = await axios.get(`https://svcy.myclass.vn/api/QuanLyNhanVienApi/LayThongTinNhanVien?maNhanVien=${maNV}`);
        let nv = res.data;
        const inputmaNV = document.querySelector('#maNhanVien');
        inputmaNV.value = nv.maNhanVien;
        inputmaNV.readOnly = true; 

        document.querySelector('#tenNhanVien').value = nv.tenNhanVien;
        document.querySelector('#heSoChucVu').value = nv.heSoChucVu;
        document.querySelector('#luongCoBan').value = nv.luongCoBan;
        document.querySelector('#soGioLamTrongThang').value = nv.soGioLamTrongThang;

        let selectChucVu = document.querySelector('#chucVu');
        for (let i = 0; i < selectChucVu.options.length; i++) {
            if (selectChucVu.options[i].text === nv.chucVu) {
                selectChucVu.selectedIndex = i;
                break;
            }
        }
    } catch (error) {
        console.error("Lỗi lấy dữ liệu:", error);
    }
}

document.querySelector('#btnCapNhat').onclick = async () => {
    const maNhanVien = document.querySelector('#maNhanVien').value;
    const selectChucVu = document.querySelector('#chucVu');

    const nvUpdate = {
        maNhanVien: maNhanVien,
        tenNhanVien: document.querySelector('#tenNhanVien').value,
        chucVu: selectChucVu.options[selectChucVu.selectedIndex].text,
        heSoChucVu: Number(document.querySelector('#heSoChucVu').value),
        luongCoBan: Number(document.querySelector('#luongCoBan').value),
        soGioLamTrongThang: Number(document.querySelector('#soGioLamTrongThang').value)
    };

    try {
        await axios.put(`https://svcy.myclass.vn/api/QuanLyNhanVienApi/CapNhatThongTinNhanVien?maNhanVien=${maNhanVien}`, nvUpdate);

        const inputMa = document.querySelector('#maNhanVien');
        inputMa.readOnly = false;
        inputMa.style.backgroundColor = '#fff';

        document.querySelector('#employeeForm').reset();
        window.getdataNhanVien(); 

    } catch (error) {
        console.error("Cập nhật thất bại:", error);
    }
}