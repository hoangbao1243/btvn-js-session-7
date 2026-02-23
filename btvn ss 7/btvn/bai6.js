const players = [
    "P001-Đặng Văn Lâm-Thủ môn",
    "P002-Quế Ngọc Hải-Hậu vệ",
    "P003-Đỗ Hùng Dũng-Tiền vệ",
    "P004-Nguyễn Quang Hải-Tiền vệ",
    "P005-Nguyễn Tiến Linh-Tiền đạo",
    "P006-Bùi Tiến Dũng-Hậu vệ",
    "P007-Nguyễn Văn Toàn-Tiền đạo"
];
function getShortestPlayerName() {
    if (players.length === 0) return "";
    let shortestName = players[0].split("-")[1];
  
for (let i = 1; i < players.length; i++) {
        let currentName = players[i].split("-")[1];
        if (currentName.length < shortestName.length) {
            shortestName = currentName;
        }
    }
    return shortestName;
}
function countPlayersWithPositionLengthGreaterThan(length) {
    let count = 0;
    for (let i = 0; i < players.length; i++) {
        let position = players[i].split("-")[2];
        if (position.length > length) {
            count++;
        }
    }
    return count;
}
console.log("--- KẾT QUẢ PHÂN TÍCH ---");
console.log("Cầu thủ có tên ngắn nhất:");
console.log(getShortestPlayerName());
let inputLength = 7;
console.log(`Số cầu thủ có tên vị trí dài hơn ${inputLength} ký tự:`);
console.log(countPlayersWithPositionLengthGreaterThan(inputLength));