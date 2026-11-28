// alert("hi");
function digitalClock() {
    let myDate =new Date ();

    let hours = (myDate.getHours() < 10 ? "0" + myDate.getHours() :  myDate.getHours()),
        minutes = (myDate.getMinutes() < 10 ? "0" + myDate.getMinutes() :  myDate.getMinutes()),
        seconds = (myDate.getSeconds() < 10 ? "0" + myDate.getSeconds() :  myDate.getSeconds()),    
        AmPm = (myDate.getHours() >= 12 ? "PM" :  "AM");

        if (myDate.getHours() == 0) {
            hours = 12;            
        }else if (myDate.getHours() > 12){
            hours = myDate.getHours() - 12;
        }else{
            hours = myDate.getHours();
        }
        // var currentTime = hours+ ' : ' +minutes+ ' : ' +seconds+ ' : ' +AmPm;

        document.getElementsByClassName("hours")[0].innerHTML = hours + ':';
        document.getElementsByClassName("minutes")[0].innerHTML = minutes + ':';
        document.getElementsByClassName("seconds")[0].innerHTML = seconds;
        document.getElementsByClassName("AmPm")[0].innerHTML = AmPm;

        var myDay = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],

         myMonth =["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

         curDate=myDate.getDate();

        var dayName = myDay[myDate.getDay()];
             currentMonth = myMonth[myDate.getMonth()];

        document.getElementsByClassName("day")[0].innerHTML = dayName;
        document.getElementsByClassName("date")[0].innerHTML = curDate+" "+ currentMonth;
        document.getElementsByClassName("years")[0].textContent = myDate.getFullYear();
}
digitalClock();

setInterval(function () {
    digitalClock();    
}, 1000);
