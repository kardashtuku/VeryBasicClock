var end = Date.now() + 0;
var timeGiven = 0;
var start = Date.now() + 0;

function setTimer()
{
    let H = parseInt(document.getElementById("hourT").value) * 3600000;
    let M = parseInt(document.getElementById("minuteT").value) * 60000;
    let S = parseInt(document.getElementById("secondT").value) * 1000;
    timeGiven = ((H < 0 || !Number.isInteger(H) ? 0 : H) + (M < 0 || !Number.isInteger(M) ? 0 : M) + (S < 0 || !Number.isInteger(S) ? 0 : S));
    end = Date.now() + timeGiven;
    document.getElementById("time").style.color = "black";
}

function setPay()
{
    start = Date.now();
}

function updateTime()
{
    let date = new Date();
    const theDate = (date.getMonth()+1)+"/"+date.getDate()+"/"+date.getFullYear();
    let hour = date.getHours();
    let minute = date.getMinutes();
    let seconds = date.getSeconds();
    let hourType = "AM";
    if (seconds<=9) seconds = "0"+seconds;
    if(minute<=9) minute = "0"+minute;

    if(document.getElementById("checker").checked) {
        if(hour <= 9 ) hour = "0"+hour;
        theTime = hour+""+minute+":"+seconds
    } else {
        if(hour >= 12) hourType = "PM";
        if(hour > 12) hour = hour-12;
        if(hour === 0) hour = 12;
        theTime = hour+":"+minute+":"+seconds+" "+hourType;
    }

    let percentDone = (timeGiven - (end - Date.now())) / timeGiven * 100;
    let pay = (Date.now() - start) / 1000 / 60 / 60 * document.getElementById("pay").value;

    let round = Math.pow(10,3);
    let color = "black";

    if (percentDone > 100) setTimer();
    else if (percentDone > 95) color = "red";
    else if (percentDone >= 90) color = "blue";

    document.getElementById("paytext").innerText = "$"+(Math.round(pay * round) / round);
    document.getElementById("date").innerHTML = theDate;
    document.getElementById("time").style.color = color;
    document.getElementById("percent").innerHTML = (Math.round(percentDone * round) / round)+"%";
    document.getElementById("time").innerHTML = theTime;
}

setInterval(updateTime, 0.01);
