
function showMessage() {
    alert("Welcome to my personal website!");
}

// Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();
<script>
$(document).ready(function() {
    $("h2").hide().fadeIn(1000);
});
</script>