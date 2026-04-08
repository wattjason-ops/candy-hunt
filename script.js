let players = {
    p1: { name: "Aidan", score: 0 },
    p2: { name: "Freya", score: 0 }
};
let currentPlayer = 'p1';
let candies = []; // Will store {room: '', id: 0}

// COORDINATES FOR YOUR PHOTOS (Percentage based)
const spots = {
    'living-room': [
        { id: 1, top: '40%', left: '50%', name: 'Cat Tunnel' },
        { id: 2, top: '55%', left: '15%', name: 'Orange Chair' },
        { id: 3, top: '58%', left: '52%', name: 'Wicker Basket' },
        { id: 4, top: '30%', left: '55%', name: 'Sunflower Chair' },
        { id: 5, top: '30%', left: '18%', name: 'Yellow Armchair' }
    ],
    'freya-room': [
        { id: 6, top: '35%', left: '65%', name: 'Stitch Stuffy' },
        { id: 7, top: '45%', left: '33%', name: 'Doll Bed' },
        { id: 8, top: '15%', left: '80%', name: 'Shelving' },
        { id: 9, top: '65%', left: '40%', name: 'Striped Rug' },
        { id: 10, top: '20%', left: '25%', name: 'Curtains' }
    ],
    'aidan-room': [
        { id: 11, top: '65%', left: '75%', name: 'Toy House' },
        { id: 12, top: '52%', left: '50%', name: 'Green Slippers' },
        { id: 13, top: '40%', left: '35%', name: 'Desk Fan' },
        { id: 14, top: '42%', left: '80%', name: 'Pillows' },
        { id: 15, top: '15%', left: '70%', name: 'Top Shelf' }
    ]
};

function startGame() {
    players.p1.name = document.getElementById('p1-name').value || "Aidan";
    players.p2.name = document.getElementById('p2-name').value || "Freya";
    
    document.getElementById('display-p1-name').innerText = players.p1.name;
    document.getElementById('display-p2-name').innerText = players.p2.name;
    
    // Randomly pick 10 spots out of 15 to have candy
    let allIds = Array.from({length: 15}, (_, i) => i + 1);
    candies = allIds.sort(() => 0.5 - Math.random()).slice(0, 10);

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('game-container').classList.remove('hidden');
    changeRoom('living-room');
}

function changeRoom(roomName) {
    const img = document.getElementById('room-img');
    img.src = `${roomName}.jpeg`;
    
    const layer = document.getElementById('hotspot-layer');
    layer.innerHTML = ''; // Clear old spots

    spots[roomName].forEach(spot => {
        const div = document.createElement('div');
        div.className = 'hotspot';
        div.style.top = spot.top;
        div.style.left = spot.left;
        div.style.width = '60px'; 
        div.style.height = '60px';
        
        div.onclick = () => handleSearch(spot.id, div);
        layer.appendChild(div);
    });
}

function handleSearch(id, element) {
    if (element.classList.contains('searched')) return;
    element.classList.add('searched');

    if (candies.includes(id)) {
        alert(`🍬 Found one! Great job, ${players[currentPlayer].name}!`);
        players[currentPlayer].score++;
        document.getElementById(`${currentPlayer}-score`).innerText = players[currentPlayer].score;
        element.style.background = "rgba(0, 255, 0, 0.5)"; // Green for found
        
        if (players[currentPlayer].score >= 5) {
            endGame(players[currentPlayer].name);
            return;
        }
    } else {
        alert("Empty! Better luck next time.");
        element.style.background = "rgba(255, 0, 0, 0.5)"; // Red for empty
    }

    // Switch turns
    currentPlayer = (currentPlayer === 'p1') ? 'p2' : 'p1';
    updateTurnUI();
}

function updateTurnUI() {
    document.getElementById('p1-score-card').classList.toggle('active', currentPlayer === 'p1');
    document.getElementById('p2-score-card').classList.toggle('active', currentPlayer === 'p2');
    document.getElementById('status-msg').innerText = `${players[currentPlayer].name}'s Turn!`;
}

function endGame(winner) {
    document.getElementById('win-screen').classList.remove('hidden');
    document.getElementById('winner-text').innerText = `🎉 ${winner} found 5 candies and wins!`;
}