const players = [
    "P001-Đặng Văn Lâm-Thủ môn",
    "P002-Quế Ngọc Hải-Hậu vệ",
    "P003-Đỗ Hùng Dũng-Tiền vệ",
    "P004-Nguyễn Quang Hải-Tiền vệ",
    "P005-Nguyễn Tiến Linh-Tiền đạo",
    "P006-Bùi Tiến Dũng-Hậu vệ",
    "P007-Nguyễn Văn Toàn-Tiền đạo"
];
function getAllPositions() {
    let uniquePositions = [];
    for (let i = 0; i < players.length; i++) {
        let pos = players[i].split("-")[2];
        if (!uniquePositions.includes(pos)) {
            uniquePositions.push(pos);
        }
    }
    return uniquePositions;
}

function findPlayersWithLongestName() {
    let longestName = "";
    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];
        if (name.length > longestName.length) {
            longestName = name;
        }
    }
    return longestName;
}
function countPlayersStartingWithLetter(letter) {
    let count = 0;
    let searchLetter = letter.toLowerCase();
    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];
        if (name.toLowerCase().startsWith(searchLetter)) {
            count++;
        }
    }
    return count;
}
console.log("--- KẾT QUẢ XỬ LÝ DỮ LIỆU ---");
console.log("1. Các vị trí duy nhất trong đội:");
console.log(getAllPositions());
console.log("\n2. Cầu thủ có tên dài nhất:");
console.log(findPlayersWithLongestName());
let char = "N";
console.log(`\n3. Số lượng cầu thủ có tên bắt đầu bằng chữ '${char}':`);
console.log(countPlayersStartingWithLetter(char));