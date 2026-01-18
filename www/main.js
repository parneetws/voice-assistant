
$(document).ready(function () {
    $('.text').textillate({
        sync: true,
        in: { effect: 'bounceIn'},
        out: { effect: 'bounceOut'} ,
        loop: true
    });
    $('.siri-message').textillate({
        sync: true,
        in: { effect: 'bounceIn'},
        out: { effect: 'bounceOut'} ,
        loop: true
    });
    var siriWave = new SiriWave({
        container: document.getElementById("siri-container"),
        width: 800,
        height: 200,
        style: 'ios9',
        amplitude: 1,
        speed: 0.3,
        frequency: 6,
        autostart: true
    });
});

