 $(document).ready(function() {
  // Highlight active menu item
  $("nav a").on("click", function() {
    $("nav a").removeClass("active");
    $(this).addClass("active");
  });
  // Contact form submission
  $("#contactForm").submit(function(e) {
    e.preventDefault();
    const name = $("#name").val();
    $("#response").text("Thank you, " + name + "! Your message has been sent successfully.");
    $(this).trigger("reset");
  });
 });