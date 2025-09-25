// app.js
let switchChoice = null;
let repetitions = null;
let doorsCount = null;

// UI button selection logic
function selectButton(group, value) {
    document.querySelectorAll(group).forEach(btn => {
        btn.classList.remove('selected');
        if (btn.dataset.value === value) btn.classList.add('selected');
    });
}

document.querySelectorAll('.switch-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        switchChoice = btn.dataset.value;
        selectButton('.switch-btn', switchChoice);
    });
});
document.querySelectorAll('.repeat-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        repetitions = parseInt(btn.dataset.value);
        selectButton('.repeat-btn', btn.dataset.value);
    });
});
document.querySelectorAll('.doors-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        doorsCount = parseInt(btn.dataset.value);
        selectButton('.doors-btn', btn.dataset.value);
    });
});

document.getElementById('montyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    if (switchChoice === null || repetitions === null || doorsCount === null) {
        document.getElementById('result').innerText = 'Wybierz wszystkie parametry!';
        return;
    }
    const res = runMontyHallSim(doorsCount, repetitions, switchChoice === 'TAK');
    document.getElementById('result').innerHTML =
        `Eksperyment powtórzono <b>${repetitions}</b> razy,<br>użytkownik wygrał <b>${res.wins}</b> razy,<br>przegrał <b>${res.losses}</b> razy,<br>co daje skuteczność <b>${res.percent}%</b>.`;
});

function runMontyHallSim(doors, reps, shouldSwitch) {
    let wins = 0;
    for (let i = 0; i < reps; i++) {
        // 1. Losuj wygrywającą bramkę
        const winning = Math.floor(Math.random() * doors);
        // 2. Użytkownik wybiera bramkę
        const userPick = Math.floor(Math.random() * doors);
        // 3. Host eliminuje wszystkie niewygrywające oprócz wybranej i wygrywającej
        let remaining = [userPick];
        if (userPick !== winning) remaining.push(winning);
        else {
            // Zostaw wygrywającą i jedną losową niewygrywającą
            let other;
            do { other = Math.floor(Math.random() * doors); } while (other === winning);
            remaining.push(other);
        }
        // 4. Zmiana wyboru jeśli trzeba
        let finalPick = userPick;
        if (shouldSwitch) {
            finalPick = remaining.find(x => x !== userPick);
        }
        // 5. Sprawdź wygraną
        if (finalPick === winning) wins++;
    }
    return {
        wins,
        losses: reps - wins,
        percent: ((wins / reps) * 100).toFixed(2)
    };
}
