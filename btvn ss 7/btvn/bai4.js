const players = [
    "P001-Đặng Văn Lâm-Thủ môn",
    "P002-Quế Ngọc Hải-Hậu vệ",
    "P003-Đỗ Hùng Dũng-Tiền vệ",
    "P004-Nguyễn Quang Hải-Tiền vệ",
    "P005-Nguyễn Tiến Linh-Tiền đạo",
    "P006-Bùi Tiến Dũng-Hậu vệ",
    "P007-Nguyễn Văn Toàn-Tiền đạo"
];
function printTeamRoster() {
    console.log("--- DANH SÁCH ĐỘI BÓNG ---");
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let id = parts[0];
        let name = parts[1];
        let pos = parts[2];
        console.log(`${i + 1}. ${id} | ${name} | ${pos}`);
    }
}
function countPlayerByPosition(playersArray) {
    let counts = {};
    for (let i = 0; i < playersArray.length; i++) {
        let pos = playersArray[i].split("-")[2];
        if (counts[pos]) {
            counts[pos]++;
        } else {
            counts[pos] = 1;
        }
    }
    return counts;
}
function hasGoalkeeper() {
    for (let i = 0; i < players.length; i++) {
        let pos = players[i].split("-")[2];
        if (pos === "Thủ môn") {
            return true;
        }
    }
    return false;
}
printTeamRoster();
console.log("\n Thống kê số lượng theo vị trí:");
let stats = countPlayerByPosition(players);
for (let pos in stats) {
    console.log(`${pos}: ${stats[pos]}`);
}
console.log("\n Đội bóng có thủ môn không?");
console.log(hasGoalkeeper() ? "Có" : "Không");