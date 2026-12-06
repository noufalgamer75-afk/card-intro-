
const form = document.getElementById("introForm");
const canvas = document.getElementById("cardCanvas");
const ctx = canvas.getContext("2d");

const photoInput = document.getElementById("photo");
const downloadBtn = document.getElementById("downloadBtn");

let profileImage = null;

function getData() {
  return {
    name: document.getElementById("name").value.trim(),
    age: document.getElementById("age").value,
    kelas: document.getElementById("class").value.trim(),
    roblox: document.getElementById("roblox").value.trim(),
    gender: document.getElementById("gender").value,
    hobby: document.getElementById("hobby").value.trim()
  };
}

function roundedRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function drawCard() {
  const data = getData();

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background
  const bg = ctx.createLinearGradient(0, 0, 900, 1100);
  bg.addColorStop(0, "#10102b");
  bg.addColorStop(0.5, "#17102e");
  bg.addColorStop(1, "#080812");

  ctx.fillStyle = bg;
  roundedRect(10, 10, 880, 1080, 35);

  // Border
  ctx.strokeStyle = "#8b5cf6";
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, 876, 1076);

  // Title
  ctx.textAlign = "center";
  ctx.fillStyle = "#a78bfa";
  ctx.font = "bold 42px Arial";
  ctx.fillText("MY INTRODUCTION", 450, 105);

  ctx.fillStyle = "#9999bb";
  ctx.font = "22px Arial";
  ctx.fillText("PERSONAL PROFILE CARD", 450, 145);

  // Photo frame
  ctx.beginPath();
  ctx.arc(450, 330, 115, 0, Math.PI * 2);
  ctx.fillStyle = "#713cff";
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(450, 330, 105, 0, Math.PI * 2);
  ctx.clip();

  if (profileImage) {
    const size = Math.min(
      profileImage.width,
      profileImage.height
    );

    const sx = (profileImage.width - size) / 2;
    const sy = (profileImage.height - size) / 2;

    ctx.drawImage(
      profileImage,
      sx, sy, size, size,
      345, 225, 210, 210
    );
  } else {
    ctx.fillStyle = "#252044";
    ctx.fillRect(345, 225, 210, 210);
    ctx.fillStyle = "#c4b5fd";
    ctx.font = "bold 75px Arial";
    ctx.textAlign = "center";
    ctx.fillText("?", 450, 355);
  }

  ctx.restore();

  // Name
  ctx.textAlign = "center";
  ctx.fillStyle = "white";
  ctx.font = "bold 42px Arial";
  ctx.fillText(
    data.name || "YOUR NAME",
    450, 510,
    760
  );

  // Information
  const items = [
    ["UMUR", data.age || "-"],
    ["KELAS", data.kelas || "-"],
    ["ROBLOX ID", data.roblox || "-"],
    ["GENDER", data.gender || "-"],
    ["HOBBY", data.hobby || "-"]
  ];

  let y = 610;

  items.forEach(([label, value]) => {
    ctx.fillStyle = "#211b3c";
    roundedRect(90, y - 38, 720, 76, 14);

    ctx.textAlign = "left";
    ctx.fillStyle = "#a78bfa";
    ctx.font = "bold 22px Arial";
    ctx.fillText(label, 120, y + 8);

    ctx.textAlign = "right";
    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.fillText(value, 780, y + 8, 480);

    y += 90;
  });

  // Footer
  ctx.textAlign = "center";
  ctx.fillStyle = "#a78bfa";
  ctx.font = "bold 20px Arial";
  ctx.fillText("THANKS FOR VISITING", 450, 1070);
}

// Upload photo
photoInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("File harus berupa gambar!");
    this.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Ukuran foto maksimal 5 MB!");
    this.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    const img = new Image();

    img.onload = function () {
      profileImage = img;
      drawCard();
    };

    img.src = event.target.result;
  };

  reader.readAsDataURL(file);
});

// Generate card
form.addEventListener("submit", function (event) {
  event.preventDefault();
  drawCard();
  alert("Introduction Card berhasil dibuat!");
});

// Download PNG
downloadBtn.addEventListener("click", function () {
  const data = getData();

  if (!data.name || !data.age || !data.gender) {
    alert("Isi nama, umur, dan gender terlebih dahulu!");
    return;
  }

  drawCard();

  canvas.toBlob(function (blob) {
    if (!blob) {
      alert("Gagal membuat gambar.");
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "my-introduction-card.png";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, "image/png");
});

// Initial preview
drawCard();
