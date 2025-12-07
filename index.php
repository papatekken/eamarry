<html>
<head>
<title>E & A </title>
<link rel="icon" href="favicon.ico" type="image/x-icon">
<link rel="stylesheet" href="style.css">
<link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Orbitron&family=Roboto:wght@300&display=swap" rel="stylesheet">
</head>
<body>

<audio loop id="playAudio">
    <source src="music/music.mp3"  type="audio/mp3">
</audio>
<section class="header">
	<video src="" id="videoBG"  class='video-background' preload  muted play-inline ></video>
	<div class="clockbox">
		<hr>
		<h1>Married for </h1>
		<div id="MyClock" class="clock" onload="showTime()"></div>
		<hr>
	</div>
</section>
<div id="dimScreen" onclick="start();">
<button class="startElement">Since 7th December 2013<BR><BR>| Click to start |</button>
</div>
</body>
<script src="code.js"></script>

</html>