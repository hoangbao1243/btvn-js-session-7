let players = [];
const positionMap = {
    1: "Thủ môn",
    2: "Hậu vệ",
    3: "Tiền vệ",
    4: "Tiền đạo"
};
function pushPlayer(id, name, position) {
    let playerStr = `${id}-${name}-${position}`;
    players.push(playerStr);
}
function printTeamRoster() {
    console.log(`--- Danh sách đội bóng (${players.length} cầu thủ) ---`);
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let id = parts[0];
       let name = parts[1];
        let pos = parts[2];
        console.log(`${i + 1}. Mã: ${id} | Tên: ${name} | Vị trí: ${pos}`);
    }
}
let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));
for (let i = 0; i < n; i++) {
    let id;
    while (true) {
        id = prompt(`Cầu thủ ${i + 1}\nNhập mã cầu thủ:`);
        let isDuplicate = false;
        for (let j = 0; j < players.length; j++) {  
                     if (players[j].split("-")[0] === id) {
                isDuplicate = true;
                break;
            }
        }
        if (isDuplicate) {
        alert("Mã cầu thủ đã tồn tại!");
        } else {
            break;
     }
    }
    let name;
    while (true) {
     name = prompt("Nhập tên cầu thủ:");
      if (name && name.trim() !== "") {
         break;
    }
        alert("Tên không được để trống!");
}
    let posChoice;
    while (true) {
        posChoice = parseInt(prompt("Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"));
        if (positionMap[posChoice]) {
            break;
        }
    }

    pushPlayer(id, name, positionMap[posChoice]);
}
printTeamRoster();