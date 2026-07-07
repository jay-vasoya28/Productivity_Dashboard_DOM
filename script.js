function dashboardHeight(){
    let navheight = document.querySelector("nav").offsetHeight;

    console.log(navheight);
    
    document.querySelector(".main-dashboard").style.height = `calc(100% - ${navheight}px)`
}
dashboardHeight()

function featureClose(){
    let close = document.querySelectorAll("#close");

    close.forEach((elem) => {
        elem.addEventListener("click", () => {
            document.querySelector("#todo-section").style.display = "none";
            document.querySelector("#dailyplan-section").style.display = "none";
            document.querySelector("#motivation-section").style.display = "none";
            document.querySelector("#pomodoro-section").style.display = "none";
            document.querySelector("#goals-section").style.display = "none";
            document.querySelector("#dashboard").style.display = "flex";
        })
    })

    document.querySelector("#todo-feature").addEventListener("click", () => {
        document.querySelector("#dashboard").style.display = "none";
        document.querySelector("#todo-section").style.display = "flex";
    })

    document.querySelector("#dailyplan-feature").addEventListener("click", () => {
        document.querySelector("#dashboard").style.display = "none";
        document.querySelector("#dailyplan-section").style.display = "flex";
    })

    document.querySelector("#motivation-feature").addEventListener("click", () => {
        document.querySelector("#dashboard").style.display = "none";
        document.querySelector("#motivation-section").style.display = "flex";
    })

    document.querySelector("#pomodoro-feature").addEventListener("click", () => {
        document.querySelector("#dashboard").style.display = "none";
        document.querySelector("#pomodoro-section").style.display = "flex";
    })

    document.querySelector("#goal-feature").addEventListener("click", () => {
        document.querySelector("#dashboard").style.display = "none";
        document.querySelector("#goals-section").style.display = "flex";
    })
}
featureClose();

function weatherFunctionality(){
    let city = "Rajkot".toLowerCase();
    let location = document.querySelector("#city");
    let temperature = document.querySelector("#temp_c");
    let condition = document.querySelector("#condition");
    let heat = document.querySelector("#Heat_Index");
    let humidity = document.querySelector("#Humidity");
    let wind = document.querySelector("#Wind");
    let apiData = null;

    async function weatherData(){
        let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=f4eca494797c44eeb21214445260607&q=${city}`);
        apiData = await response.json();

        console.log(apiData);

        location.textContent = `${apiData.location.name}(${apiData.location.region})`;
        temperature.textContent = `${apiData.current.temp_c}°C`;
        condition.textContent = `${apiData.current.condition.text}`;
        heat.textContent = `Heat_Index: ${apiData.current.heatindex_c}%`;
        humidity.textContent = `Humidity: ${apiData.current.humidity}%`;
        wind.textContent = `Wind: ${apiData.current.wind_kph} km/h`;
    }
    weatherData()
}
weatherFunctionality();

function dateandtimeFunctionality(){
    let daysofWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    let months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    let date = new Date();
    let weekDay = daysofWeek[date.getDay()];
    let monthofYear = months[date.getMonth()];
    let year = date.getFullYear();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let hours = date.getHours();
    let dateofDay = date.getDate();
    let inDate = document.querySelector("#date");
    let inDay = document.querySelector("#day");

    inDate.textContent = `${dateofDay} ${monthofYear}, ${year}`

    if(hours >= 12){
        inDay.innerHTML = `${weekDay},<br>${String(hours - 12).padStart("2","0")}:${String(minutes).padStart("2","0")}:${String(seconds).padStart("2","0")} PM`
        if(hours >= 12 && hours < 15){
            document.querySelector("#first").src = "images/afternoon.jpg"
            document.querySelector("#second").src = "images/afternoom.gif"
        }else if(hours >= 15 && hours < 17){
            document.querySelector("#first").src = "images/eveningimg.avif"
            document.querySelector("#second").src = "images/sunset.webp"
        }else{
            document.querySelector("#first").src = "images/night.jpg"
            document.querySelector("#second").src = "images/nightmoon.gif"
        }
    }else{
        inDay.innerHTML = `${weekDay},<br>${String(hours).padStart("2","0")}:${String(minutes).padStart("2","0")}:${String(seconds).padStart("2","0")} AM`
        if(hours>=5 && hours<12){
            document.querySelector("#first").src = "images/sunriseimg.jpg"
            document.querySelector("#second").src = "images/sunR.gif"
        }else{
            document.querySelector("#first").src = "images/night.jpg"
            document.querySelector("#second").src = "images/nightmoon.gif"
        }
    }
}
setInterval(() => {
    dateandtimeFunctionality();
},1000)


function todoFeature(){
    let todoiconClick = document.querySelector("#todo-feature");
    let todoForm = document.querySelector("#todo-form");
    let taskshowArea = document.querySelector(".todo-show");

    // todoiconClick.addEventListener("click", () => {
    //     document.querySelector("#dashboard").style.display = "none";
    //     document.querySelector("#todo-section").style.display = "flex";
    // })

    let taskDataArr = JSON.parse(localStorage.getItem('taskData')) || [];
    localStorage.setItem("taskData",JSON.stringify(taskDataArr));

    const taskCard = (taskCard = taskDataArr) => {
        taskshowArea.innerHTML = ""
        taskCard.forEach((elem,index) => {
            taskshowArea.innerHTML += `<div class="task-data">
                        <div class="task-data1">
                            <h1>${elem.taskTitle} ${elem.imp? "<span>IMP</span>" : ""}</h1>
                            <button id="task-del-btn" data-index="${index}">Mark as Completed</button>
                        </div>
                        <div class="task-data2">
                            <p>${elem.taskDescription}</p>
                        </div>
                    </div>`
        })
    }
    taskCard();


    todoForm.addEventListener("submit", (event) => {
        event.preventDefault()
        let taskName = document.querySelector("#task-name").value;
        let taskDis = document.querySelector("#task-dis").value;
        let taskImp = document.querySelector("#task-checkbox").checked;

        taskDataArr.push({
            id: Date.now(),
            taskTitle: taskName,
            taskDescription: taskDis,
            imp: taskImp
        })
        localStorage.setItem("taskData",JSON.stringify(taskDataArr));
        taskCard();

        todoForm.reset();
    })

    let deleteTask = (index) => {
        console.log(index);
        taskDataArr.splice(index,1)
        localStorage.setItem("taskData",JSON.stringify(taskDataArr));
        taskCard();
    }

    taskshowArea.addEventListener("click", (e) => {
        let btn = e.target.closest("#task-del-btn");

        if (btn) {
            const index = btn.dataset.index;
            deleteTask(index);
        }
    });
}
todoFeature()

function motivationQuote(){
    let motivationLine = document.querySelector("#main-motivation-line");
    let motivationQuoteAuthor = document.querySelector("#author-name");
    async function motivationQuoteApi() {
        let quoteApi = await fetch(`https://dummyjson.com/quotes/random`);
        let quoteApiData = await quoteApi.json();

        motivationLine.textContent = `${quoteApiData.quote}`;
        motivationQuoteAuthor.textContent = `__${quoteApiData.author}`
    }
    motivationQuoteApi()
}
motivationQuote()

function goalsFeature(){
    let goalsForm = document.querySelector("#goals-form");
    let goalsshowArea = document.querySelector(".goals-show");

    let goalsDataArr = JSON.parse(localStorage.getItem('goalsData')) || [];
    localStorage.setItem("goalsData",JSON.stringify(goalsDataArr));

    const goalsCard = (goalsCard = goalsDataArr) => {
        goalsshowArea.innerHTML = ""
        goalsCard.forEach((elem,index) => {
            goalsshowArea.innerHTML += `<div class="goals-data">
                        <div class="goals-data1">
                            <h1>${elem.goalTitle}</h1>
                            <button id="goals-del-btn" data-index="${index}"><i class="ri-close-large-line"></i></button>
                        </div>
                        <div class="goals-data2">
                            <p>${elem.goalDescription}</p>
                        </div>
                    </div>`
        })
    }
    goalsCard();


    goalsForm.addEventListener("submit", (event) => {
        event.preventDefault()
        let goalName = document.querySelector("#goals-name").value;
        let goalDis = document.querySelector("#goals-dis").value;

        goalsDataArr.push({
            id: Date.now(),
            goalTitle: goalName,
            goalDescription: goalDis
        })
        localStorage.setItem("goalsData",JSON.stringify(goalsDataArr));
        goalsCard();

        goalsForm.reset();
    })

    let deleteGoal = (index) => {
        console.log(index);
        goalsDataArr.splice(index,1)
        localStorage.setItem("goalsData",JSON.stringify(goalsDataArr));
        goalsCard();
    }

    goalsshowArea.addEventListener("click", (e) => {
        let btn = e.target.closest("#goals-del-btn");

        if (btn) {
            const index = btn.dataset.index;
            deleteGoal(index);
        }
    });
}
goalsFeature();

function pomodoroFeature(){
    let timeShow = document.querySelector("#pomodoro-min");
    let start  = document.querySelector("#time-start");
    let pause = document.querySelector("#time-pause");
    let reset = document.querySelector("#time-reset");
    let heading = document.querySelector(".pomodoro-heading h1");
    let tolSeconds = 25 * 60;
    let interval;
    let timeForWork = true;

    let updateTimer = () => {
        let minutes = Math.floor(tolSeconds / 60);
        let seconds = tolSeconds % 60;

        timeShow.innerHTML = `${String(minutes).padStart("2","0")}:${String(seconds).padStart("2","0")}`
    };

    let startTimer = () => {
        clearInterval(interval)
        
        if(timeForWork){
            interval = setInterval(() => {
                if(tolSeconds > 0){
                    tolSeconds--;
                    updateTimer();
                }else{
                    heading.textContent = `Take a Break`
                    timeForWork = false
                    clearInterval(interval);
                    tolSeconds = 5 * 60;
                    timeShow.innerHTML = `05:00`
                    startTimer()
                }
            },1000)
        }else{
            interval = setInterval(() => {
                if(tolSeconds > 0){
                    tolSeconds--;
                    updateTimer();
                }else{
                    heading.textContent = `work session`;
                    timeForWork = true
                    clearInterval(interval);
                    tolSeconds = 25 * 60;
                    timeShow.innerHTML = `25:00`
                }
            },1000)
        }
    }

    let paushTimer = () => clearInterval(interval);

    let resetTimer = () => {
        clearInterval(interval);
        tolSeconds = 25 * 60;
        updateTimer()
    }

    start.addEventListener("click", () => {
        startTimer()
    })

    pause.addEventListener("click", () => {
        paushTimer()
    })

    reset.addEventListener("click", () => {
        resetTimer()
    })
}
pomodoroFeature();

function dailyPlanFeature() {
    let cards = document.querySelectorAll(".dailyplan-time div");

    let planData = JSON.parse(localStorage.getItem("dailyPlan")) || new Array(cards.length).fill("");

    cards.forEach((elem, index) => {
        let input = elem.querySelector("input");
        let text = elem.querySelector("#plan-text");
        let dailyPlanSaveBtn = elem.querySelector("#dailyplan-save");
        let dailyPlanEditBtn = elem.querySelector("#dailyplan-edit");

        if (planData[index]) {
            text.textContent = planData[index];
            text.style.display = "block";
            input.style.display = "none";
        }

        dailyPlanSaveBtn.addEventListener("click", () => {
            let value = input.value.trim();

            if (!value){
                planData[index] = "";
                localStorage.setItem("dailyPlan",JSON.stringify(planData));
                return;
            }

            text.textContent = value;

            input.style.display = "none";
            text.style.display = "block";

            planData[index] = value;
            localStorage.setItem("dailyPlan",JSON.stringify(planData));
        });

        dailyPlanEditBtn.addEventListener("click", () => {
            input.value = text.textContent;

            text.style.display = "none";
            input.style.display = "block";
            input.focus();
        });
    });
}
dailyPlanFeature();

function changeTheme(){
    let modeIcon = document.querySelector("#mode-icon");
    let modeIconTag = modeIcon.querySelector("i");
    let body = document.body;

    // JS se hi theme ka CSS inject kar rahe hain (CSS/HTML file me kuch nahi chhedna)
    let themeStyle = document.createElement("style");
    themeStyle.id = "theme-style";
    themeStyle.textContent = `
        body{
            background-color: #f4f4f4;
            color: #111111;
            transition: background-color 0.3s ease, color 0.3s ease;
        }
        body.dark-theme{
            background-color: #121212;
            color: #eaeaea;
        }
        body.dark-theme main #dashboard nav{
            background-color: #1e1e1e;
        }
        body.dark-theme main #dashboard nav #mode-icon{
            background-color: #2b2b2b;
        }
        body.dark-theme main #dashboard nav #mode-icon i{
            color: #eaeaea;
        }
        body.dark-theme main #dashboard .main-dashboard #weather{
            background-color: rgba(43,43,43,0.6);
            border-color: #444444;
        }
        body.dark-theme main #dashboard .main-dashboard #featuresIcon{
            background-color: rgba(43,43,43,0.6);
            border-color: #444444;
        }
        body.dark-theme main #dashboard .main-dashboard #featuresIcon div:hover{
            border: 1px solid white;
        }
        body.dark-theme #close{
            background-color: #2b2b2b;
        }
        body.dark-theme main #todo-section .todo-main .todo-input,
        body.dark-theme main #todo-section .todo-main .todo-show,
        body.dark-theme main #goals-section .goals-main .goals-input,
        body.dark-theme main #goals-section .goals-main .goals-show,
        body.dark-theme main #dailyplan-section .dailyplan-time div,
        body.dark-theme main #pomodoro-section .pomodoro-part .pomodoro-box .pomodoro-heading,
        body.dark-theme main #pomodoro-section .pomodoro-part .pomodoro-box .pomodoro-time .pomodoro-time-btn button{
            background-color: #2b2b2b;
            color: #eaeaea;
        }
        body.dark-theme main #dailyplan-section .dailyplan-time div .dailyplan-btns button{
            background-color: #ffffff;
            color: #000000;
        }
        body.dark-theme main #motivation-section .motivation-part .motivation-box{
            background-color: #1e1e1e;
            border-color: #2b2b2b;
        }
        body.dark-theme main #motivation-section .motivation-part .motivation-box .motivation-head .moti-head,
        body.dark-theme main #motivation-section .motivation-part .motivation-box .motivation-author .author-box{
            background-color: #2b2b2b;
        }
        body.dark-theme main #motivation-section .motivation-part .motivation-box .motivation-head .moti-head h1,
        body.dark-theme main #motivation-section .motivation-part .motivation-box .motivation-author .author-box #author-name{
            color: #eaeaea;
        }
    `;
    document.head.appendChild(themeStyle);

    let setIcon = (theme) => {
        if(theme === "dark"){
            modeIconTag.classList.remove("ri-sun-fill");
            modeIconTag.classList.add("ri-moon-fill");
        }else{
            modeIconTag.classList.remove("ri-moon-fill");
            modeIconTag.classList.add("ri-sun-fill");
        }
    }

    // featuresIcon ke andar wali images ke light/dark src
    let featureImages = {
        "#todo-feature": { light: "images/todo-light.avif", dark: "images/todoDark.png" },
        "#dailyplan-feature": { light: "images/daily-planLight.jpg", dark: "images/daily-PlanDark.png" },
        "#motivation-feature": { light: "images/moti-light.jpg", dark: "images/moti-Dark.jpg" },
        "#pomodoro-feature": { light: "images/pomolight.jpeg", dark: "images/pomoDark.jpg" },
        "#goal-feature": { light: "images/goalsLight.avif", dark: "images/goalsDark.jpg" }
    };

    let setFeatureImages = (theme) => {
        Object.keys(featureImages).forEach((selector) => {
            let img = document.querySelector(`${selector} img`);
            if(img){
                img.src = theme === "dark" ? featureImages[selector].dark : featureImages[selector].light;
            }
        });
    }

    let applyTheme = (theme) => {
        if(theme === "dark"){
            body.classList.add("dark-theme");
        }else{
            body.classList.remove("dark-theme");
        }
        setIcon(theme);
        setFeatureImages(theme);
    }

    // localStorage se pehle se saved theme uthao, warna default light
    let savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme);

    modeIcon.addEventListener("click", () => {
        let currentTheme = body.classList.contains("dark-theme") ? "dark" : "light";
        let newTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    })
}
changeTheme()