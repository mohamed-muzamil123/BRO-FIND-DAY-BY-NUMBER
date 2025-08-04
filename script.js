      //Input field
      let inputNumber = document.getElementById("inputNumber");
      let inputNumberError = document.getElementById("inputNumberError");
      inputNumberError.style.color = "red";
      //Enter button
      let enterBtn = document.getElementById("enterBtn");

      //Numbers
      let numberOne = document.getElementById("numberOne");
      let numberTwo = document.getElementById("numberTwo");
      let numberThree = document.getElementById("numberThree");
      let numberFour = document.getElementById("numberFour");
      let numberFive = document.getElementById("numberFive");
      let numberSix = document.getElementById("numberSix");
      let numberSeven = document.getElementById("numberSeven");

      let checkingDisplay = "";
      let checkingDisplaySure = false;

      function inputNumberOnKeyUp() {
        if (checkingDisplaySure) {
          checkingDisplay.style.display = "none";
          checkingDisplaySure = false;
        }
        if (Number(inputNumber.value) >= 1 && Number(inputNumber.value) <= 7) {
          inputNumberError.innerText = "";
          return true;
        } else if (inputNumber.value === "") {
          inputNumberError.innerText = "";
          return false;
        } else {
          inputNumberError.innerText = "Enter Number between 1 - 7";
          return false;
        }
      }

      enterBtn.addEventListener("click", function () {
        if (inputNumberOnKeyUp()) {
          switch (Number(inputNumber.value)) {
            case 1:
              numberOne.style.display = "block";
              checkingDisplay = numberOne;
              checkingDisplaySure = true;
              break;

            case 2:
              numberTwo.style.display = "block";
              checkingDisplay = numberTwo;
              checkingDisplaySure = true;
              break;

            case 3:
              numberThree.style.display = "block";
              checkingDisplay = numberThree;
              checkingDisplaySure = true;
              break;

            case 4:
              numberFour.style.display = "block";
              checkingDisplay = numberFour;
              checkingDisplaySure = true;
              break;

            case 5:
              numberFive.style.display = "block";
              checkingDisplay = numberFive;
              checkingDisplaySure = true;
              break;

            case 6:
              numberSix.style.display = "block";
              checkingDisplay = numberSix;
              checkingDisplaySure = true;
              break;

            case 7:
              numberSeven.style.display = "block";
              checkingDisplay = numberSeven;
              checkingDisplaySure = true;
              break;

            default:
          }
        }else {
          inputNumberError.innerText = "Enter Number between 1 - 7";
        }
      });