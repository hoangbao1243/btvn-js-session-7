let playerIds = ["P001", "P002", "P003"];
let playerNames = ["Quang Hải", "Công Phượng", "Hoàng Đức"];
let playerJerseyNumbers = [19, 10, 14];

function printTeamRoster() {
    console.log(`--- Danh sách đội bóng (${playerIds.length} cầu thủ) ---`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. Mã: ${playerIds[i]} - Tên: ${playerNames[i]} - Số áo: ${playerJerseyNumbers[i]}`);
    }
}

function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    let index = playerIds.indexOf(playerId);
    if (index !== -1) {
        playerNames[index] = newName;
        playerJerseyNumbers[index] = newJerseyNumber;
        return true;
    }
    return false;
}

printTeamRoster();

let idToUpdate = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001):");

let indexFound = playerIds.indexOf(idToUpdate);

if (indexFound !== -1) {
    let newName = prompt("Nhập tên mới cho cầu thủ:");
    let newJersey;
    
    while (true) {
        newJersey = parseInt(prompt("Nhập số áo mới (1-99):"));
        if (newJersey >= 1 && newJersey <= 99) {
            break;
        }
        alert("Số áo không hợp lệ! Vui lòng nhập từ 1 đến 99.");
    }

    let success = updatePlayerNameAndJersey(idToUpdate, newName, newJersey);
    
    if (success) {
        console.log("\nCập nhật thành công!");
        printTeamRoster();
    }
} else {
    alert("Không tìm thấy cầu thủ với mã này!");
    console.log("Lỗi: Không tìm thấy mã cầu thủ.");
}