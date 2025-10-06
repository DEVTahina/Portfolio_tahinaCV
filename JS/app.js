let html = document.querySelector(".section_quatre_circle_html"), 
    progressValueHtml = document.querySelector(".section_quatre_value_html");

let css =  document.querySelector(".section_quatre_circle_css"),
    progressValueCss = document.querySelector(".section_quatre_value_css");

let python =  document.querySelector(".section_quatre_circle_python"),
    progressValuePython = document.querySelector(".section_quatre_value_python");

let java =  document.querySelector(".section_quatre_circle_java"),
    progressValueJava = document.querySelector(".section_quatre_value_java");

let javascript = document.querySelector(".section_quatre_circle_javascript"), 
    progressValueJavascript = document.querySelector(".section_quatre_value_javascript");

let php =  document.querySelector(".section_quatre_circle_php"),
    progressValuePhp = document.querySelector(".section_quatre_value_php");

let mysql =  document.querySelector(".section_quatre_circle_mysql"),
    progressValueMysql = document.querySelector(".section_quatre_value_mysql");

let react =  document.querySelector(".section_quatre_circle_react"),
    progressValueReact = document.querySelector(".section_quatre_value_react");

let progressStarValueHtml = 0,
progressStarValueCss = 0,
progressStarValuePython = 0,
progressStarValueJava = 0,
progressStarValueJavascript = 0,
progressStarValuePhp = 0,
progressStarValueMysql = 0,
progressStarValueReact = 0,
progressEndValueHtml = 85,
progressEndValueCss = 90,
progressEndValuePython = 45,
progressEndValueJava = 20,
progressEndValueJavascript = 30,
progressEndValuePhp = 10,
progressEndValueMysql = 20,
progressEndValueReact = 5,
speed = 100;

let progressHtml = setInterval(() =>{
    progressStarValueHtml++;
    progressValueHtml.textContent =`${progressStarValueHtml}%`
    html.style.background = `conic-gradient(rgb(255, 215, 15)
    ${progressStarValueHtml * 3.6}deg, #ededed 0deg)`
    if(progressStarValueHtml == progressEndValueHtml){
        clearInterval(progressHtml);
    }
}, speed);

let progressCss = setInterval(() =>{
    progressStarValueCss++;
    progressValueCss.textContent =`${progressStarValueCss}%`
    css.style.background = `conic-gradient(rgb(255, 215, 15)
    ${progressStarValueCss * 3.6}deg, #ededed 0deg)`
    if(progressStarValueCss == progressEndValueCss){
        clearInterval(progressCss);
    }
}, speed);

let progressPython = setInterval(() =>{
    progressStarValuePython++;
    progressValuePython.textContent =`${progressStarValuePython}%`
    python.style.background = `conic-gradient(rgb(255, 215, 15)
    ${progressStarValuePython * 3.6}deg, #ededed 0deg)`
    if(progressStarValuePython == progressEndValuePython){
        clearInterval(progressPython);
    }
}, speed);

let progressJava = setInterval(() =>{
    progressStarValueJava++;
    progressValueJava.textContent =`${progressStarValueJava}%`
    java.style.background = `conic-gradient(rgb(255, 215, 15)
    ${progressStarValueJava * 3.6}deg, #ededed 0deg)`
    if(progressStarValueJava== progressEndValueJava){
        clearInterval(progressJava);
    }
}, speed);

let progressJavascript = setInterval(() =>{
    progressStarValueJavascript++;
    progressValueJavascript.textContent =`${progressStarValueJavascript}%`
    javascript.style.background = `conic-gradient(rgb(255, 215, 15)
    ${progressStarValueJavascript * 3.6}deg, #ededed 0deg)`
    if(progressStarValueJavascript == progressEndValueJavascript){
        clearInterval(progressJavascript);
    }
}, speed);

let progressPhp = setInterval(() =>{
    progressStarValuePhp++;
    progressValuePhp.textContent =`${progressStarValuePhp}%`
    php.style.background = `conic-gradient(rgb(255, 215, 15)
    ${progressStarValuePhp * 3.6}deg, #ededed 0deg)`
    if(progressStarValuePhp == progressEndValuePhp){
        clearInterval(progressPhp);
    }
}, speed);

let progressMysql = setInterval(() =>{
    progressStarValueMysql++;
    progressValueMysql.textContent =`${progressStarValueMysql}%`
    mysql.style.background = `conic-gradient(rgb(255, 215, 15)
    ${progressStarValueMysql * 3.6}deg, #ededed 0deg)`
    if(progressStarValueMysql== progressEndValueMysql){
        clearInterval(progressMysql);
    }
}, speed);

let progressReact = setInterval(() =>{
    progressStarValueReact++;
    progressValueReact.textContent =`${progressStarValueReact}%`
    react.style.background = `conic-gradient(rgb(255, 215, 15)
    ${progressStarValueReact * 3.6}deg, #ededed 0deg)`
    if(progressStarValueReact== progressEndValueReact){
        clearInterval(progressReact);
    }
}, speed);


