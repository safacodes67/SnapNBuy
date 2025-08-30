document.getElementById("checkoutForm").addEventListener("submit", function(event){
    event.preventDefault();

    // You can fetch these values to send to your backend
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const address = document.getElementById("address").value;

    // For now, just show a confirmation message
    document.getElementById("responseMsg").innerText = `Thank you ${name}! Your order has been placed.`;

    // Reset the form
    document.getElementById("checkoutForm").reset();
});

