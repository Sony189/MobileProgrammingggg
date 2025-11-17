$(document).ready(function(){

  const realCodes = ["A123", "B456", "C789"];

  $(".hamburger").click(function(){
    $("#menu").slideToggle(300);
  });

  $("#checkBtn").click(function(){
    const code = $("#productCode").val().trim().toUpperCase();
    const $result = $("#result");

    if(code === "") {
      $result.text("⚠️ Please enter a product code.")
             .css({"background-color":"#fff3cd","border":"1px solid #ffeeba","color":"#856404"});
    } else if(realCodes.includes(code)){
      $result.text("✅ Product is REAL.")
             .css({"background-color":"#d4edda","border":"1px solid #c3e6cb","color":"#155724"});
    } else {
      $result.text("❌ Product is FAKE.")
             .css({"background-color":"#f8d7da","border":"1px solid #f5c6cb","color":"#721c24"});
    }
  });

  let stream;

  $("#scanBtn").click(async function(){
    $("#camera-container").show();
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      $("#camera").prop("srcObject", stream);
      $("#camera")[0].play();
    } catch (err) {
      alert("Camera access denied or not available.");
      console.error(err);
    }
  });

  $("#closeCamera").click(function(){
    $("#camera-container").hide();
    if(stream){
      stream.getTracks().forEach(track => track.stop());
    }
  });

});