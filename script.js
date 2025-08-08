document.getElementById("checkinForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  // เก็บข้อมูลข้อความในตัวแปร
  const guestName = formData.get("guestName");
  const bookedBy = formData.get("bookedBy");
  const checkinDate = formData.get("checkinDate");
  const checkinTime = formData.get("checkinTime");
  const roomNumber = formData.get("roomNumber");
  const breakfastTime = formData.get("breakfastTime");
  const totalAmount = formData.get("totalAmount");
  const paymentToday = formData.get("paymentToday");
  const paymentMethod = formData.get("paymentMethod");
  const deposit = formData.get("deposit");
  const depositMethod = formData.get("depositMethod");
  const note = formData.get("note");
  const photoFile = formData.get("photo");

  // สร้าง HTML แสดงผลข้อมูล
  let resultHTML = `
    <h2>สรุปข้อมูลเช็คอิน</h2>
    <p><strong>ชื่อผู้เข้าพัก:</strong> ${guestName}</p>
    <p><strong>จองในนาม:</strong> ${bookedBy}</p>
    <p><strong>เช็คอินวันที่:</strong> ${checkinDate}</p>
    <p><strong>เช็คอินเวลา:</strong> ${checkinTime}</p>
    <p><strong>ห้องพักเลขที่:</strong> ${roomNumber}</p>
    <p><strong>เวลาอาหารเช้า (ถ้ามี):</strong> ${breakfastTime}</p>
    <p><strong>ยอดรวม:</strong> ${totalAmount} บาท</p>
    <p><strong>ยอดชำระ ณ วันเช็คอิน:</strong> ${paymentToday} บาท (${paymentMethod})</p>
    <p><strong>ยอดมัดจำกุญแจ:</strong> ${deposit} บาท (${depositMethod})</p>
    <p><strong>หมายเหตุ:</strong> ${note}</p>
  `;

  // อ่านไฟล์รูปภาพและแสดงผล
  if (photoFile && photoFile.size > 0) {
    const reader = new FileReader();
    reader.onload = function (e) {
      resultHTML += `<p><strong>รูปภาพที่แนบ:</strong></p><img src="${e.target.result}" alt="รูปแนบ" />`;
      showResult(resultHTML);
    };
    reader.readAsDataURL(photoFile);
  } else {
    showResult(resultHTML);
  }
});

function showResult(html) {
  document.getElementById("checkinForm").style.display = "none";
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = html;
  resultDiv.style.display = "block";
}
