let playerIds = [];
let playerPositions = [];

const positionMap = {
    1: "Thủ môn",
    2: "Hậu vệ",
    3: "Tiền vệ",
    4: "Tiền đạo"
};
function printTeamRoster() {
    console.log(`Đội bóng hiện tại (${playerIds.length} cầu thủ):`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
    }
}
function findPlayersByPosition(position) {
    let indices = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            indices.push(i);
        }
    }
    return indices;
}
let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));
for (let i = 0; i < n; i++) {
    let id;
    while (true) {
        id = prompt(`Nhập cầu thủ ${i + 1}\nMã cầu thủ:`);
        if (playerIds.includes(id)) {
            alert("Mã cầu thủ đã tồn tại!");
        } else {
            break;
        }
    }
    let posChoice;
    while (true) {
        posChoice = parseInt(prompt(`Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):`));
        if (positionMap[posChoice]) {
            break;
        }
    }
    playerIds.push(id);
    playerPositions.push(positionMap[posChoice]);
}

let searchChoice = parseInt(prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"));
let searchPositionName = positionMap[searchChoice];

printTeamRoster();

let resultIndices = findPlayersByPosition(searchPositionName);
console.log(`Số cầu thủ ở vị trí ${searchPositionName}: ${resultIndices.length}`);
console.log(`Các chỉ số cầu thủ ở vị trí ${searchPositionName}: ${resultIndices.join(", ")}`);