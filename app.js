console.log("Hello World");

// tạo một chuỗi chứa đối tượng json
var string_json= '{"ten": "Nguyen Nhat Long","email":"nguyennhatlong2403@gmail.com","tuoi":"20", "NamSinh":"2005"}';

//chuyển chuỗi json thành đối tượng trong nodejs
var object_json = JSON.parse(string_json);

//hiển thị các giá trị trong đối tượng json
console.log("Ten la:" + object_json.ten);
console.log("Email la:" + object_json.email);
console.log("Tuoi la:" +object_json.tuoi);
console.log("Nam Sinh la:" +object_json.NamSinh);

// / Hàm tính số tuổi dựa trên năm sinh
function tinhTuoi(namSinh) {
    const namHienTai = new Date().getFullYear(); // Lấy năm hiện tại
    const tuoi = namHienTai - namSinh; // Tính tuổi
    return tuoi;
}

// Ví dụ sử dụng hàm tính tuổi
const namSinh = 2005; // Bạn có thể thay đổi năm sinh
console.log("Tuoi tinh theo nam sinh " + namSinh + " la: " + tinhTuoi(namSinh));


