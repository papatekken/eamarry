const weddingYear = 2013;
const weddingMonth = 12;
const weddingDay = 7;


function showTime() 
{
	var dt1 = new Date();
	var dt2	= new Date(weddingYear +"-" +weddingMonth +"-" +weddingDay);

	var diff_date =  dt1 - dt2;

	var num_year = Math.floor(diff_date/31536000000);
	var num_month = Math.floor((diff_date % 31536000000)/2628000000);
	var num_day = Math.floor(((diff_date % 31536000000) % 2628000000)/86400000) - leapYearCount(weddingYear, weddingMonth, weddingDay);
	var num_hour = Math.floor((((diff_date % 31536000000) % 2628000000) %86400000)/3600000);
	var num_min = Math.floor(((((diff_date % 31536000000) % 2628000000) %86400000)%3600000) /60000);
	var num_sec = Math.floor((((((diff_date % 31536000000) % 2628000000) %86400000) %3600000) %60000)/1000);

    num_hour = (num_hour < 10) ? " " + num_hour : num_hour;
    num_min = (num_min < 10) ? " " + num_min : num_min;
    num_sec = ( num_sec < 10) ? " " + num_sec : num_sec;  
	
	var dategap = num_year + ' years ' + num_month + '  months ' + num_day + ' days ' + num_hour + ' hours '  + num_min + ' minutes ' + num_sec + ' seconds ' ;

    document.getElementById("MyClock").innerText = dategap;
    document.getElementById("MyClock").textContent = dategap;
    
    setTimeout(showTime, 1000);
}

function leapYearCount(y,m,d){
    var yearNow = new Date().getFullYear(),
        yearThen = y,
        beginYear = 0,
        endYear = 0,
        leapYearCount = 0;

    var isLeapYear = function(year){
      return ((year % 4 == 0) && (year % 100 != 0)) || (year % 400 == 0);
    }

    if(yearNow < y){
       beginYear = yearNow;
       endYear = y;
    }else if(yearNow > y){
       beginYear = y;
       endYear = yearNow;
    }else if(yearNow == y){
       beginYear = y;
       endYear = y;
    }

    for(i = beginYear; i <= endYear; i++){
      if(isLeapYear(i)){
        leapYearCount++;
      }
    }
    return leapYearCount;
}

const videoElement = document.getElementById('videoBG');
videoElement.addEventListener('ended', playRandomVideo);

function start()
{
	const bgmusic =  document.getElementById('playAudio');
	bgmusic.play();
	videoElement.style.display = "block";
	const startlayer = document.getElementById("dimScreen");
	startlayer.style.display = "none";

    playRandomVideo();
}


	

const videos = [
	'video/video1.mp4',
	'video/video2.mp4',
	'video/video3.mp4',
	'video/video4.mp4',
	'video/video5.mp4'
];

const preloadedVideos = videos.map(src => {
	const vid = document.createElement('video');
	vid.src = src;
	vid.preload = 'auto';
	return vid;
});

function playRandomVideo() {
	const randomIndex = Math.floor(Math.random() * videos.length);
	const nextVideo = preloadedVideos[randomIndex];
	videoElement.src = nextVideo.src;
	videoElement.play();
}

showTime();