   let display = document.getElementById("inputbox");
        let buttons = document.querySelectorAll("button");

        let buttonArray = Array.from(buttons);
        let string = "";

        buttonArray.forEach(function (btn) {
            btn.addEventListener("click", function (e) {
                const data = e.target.innerHTML;

                if (data === "del") {
                    string = string.substring(0, string.length - 1);
                } else if (data === "AC") {
                    string = "";
                } else if (data === "=") {
                    if (string === "7/3/2008") {
                        display.value = "Anshu Yadav";
                        string = "";
                    } else if (string === "420") {
                        display.value = "Are You Thif";
                        string = "";
                    } else {
                        try {
                            string = eval(string).toString();
                            display.value = string;
                        } catch {
                            display.value = "Error";
                            string = "";
                        }
                    }

                } else {
                    string += data;
                }
                if (data !== "=") {
                    display.value = string;
                }
            });
        });