let title = document.querySelector(".title");
let btn = document.getElementById("btn");
let turn = "X";
let squares = [];
let gameOver = false; // variable to stop the game after win or draw

function game(id) {

    // prevent playing after the game ends
    if (gameOver) {
        return;
    }

    let element = document.getElementById(id);

        if (element.innerHTML == "") {


            // Play the click sound
            let clickAudio = document.getElementById("clicksound");
            clickAudio.currentTime = 0; // Resets sound if clicked rapidly
            clickAudio.play();
    
        }    
        
    if (turn === "X" && element.innerHTML == "") {

        element.innerHTML = "X";
        turn = "O";
        title.innerHTML = "O";

    }
    else if (turn === "O" && element.innerHTML == "") {

        element.innerHTML = "O";
        turn = "X";
        title.innerHTML = "X";

    }

    // check winner after every move
    winner();
}

function winner() {

    // store the values of all squares
    for (let i = 1; i < 10; i++) {

        squares[i] = document.getElementById("item" + i).innerHTML;

    }

    // check all winning combinations
    if (squares[1] == squares[2] && squares[2] == squares[3] && squares[1] != "") {

        end(1, 2, 3);

    }
    else if (squares[4] == squares[5] && squares[5] == squares[6] && squares[4] != "") {

        end(4, 5, 6);

    }
    else if (squares[7] == squares[8] && squares[8] == squares[9] && squares[7] != "") {

        end(7, 8, 9);

    }
    else if (squares[1] == squares[4] && squares[4] == squares[7] && squares[1] != "") {

        end(1, 4, 7);

    }
    else if (squares[2] == squares[5] && squares[5] == squares[8] && squares[2] != "") {

        end(2, 5, 8);

    }
    else if (squares[3] == squares[6] && squares[6] == squares[9] && squares[3] != "") {

        end(3, 6, 9);

    }
    else if (squares[1] == squares[5] && squares[5] == squares[9] && squares[1] != "") {

        end(1, 5, 9);

    }
    else if (squares[3] == squares[5] && squares[5] == squares[7] && squares[3] != "") {

        end(3, 5, 7);

    }

    else {

        let full = true;

        // check if all squares are filled
        for (let i = 1; i < 10; i++) {

            if (squares[i] == "") {
                full = false;
            }

        }

        // if the board is full and no winner → draw
        if (full === true) {
            title.innerHTML = "Is Draw !";

            let drawaudio = document.getElementById("drawsound")
            drawaudio.play()
            gameOver = true; // stop the game on draw
        }

    }

}


function end(num1, num2, num3) {

    title.innerHTML = squares[num1] + " Winner !";

    let winaudio = document.getElementById("winsound")

    winaudio.play()


    // highlight the winning squares
    document.getElementById('item' + num1).style.background = "black";
    document.getElementById('item' + num2).style.background = "black";
    document.getElementById('item' + num3).style.background = "black";

    gameOver = true; // stop the game after someone wins
}


btn.onclick = function reload() {

    // reload the page to restart the game
    location.reload();

}