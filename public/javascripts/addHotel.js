async function addHotel(url) {
  try {
    const hotelName = prompt("Hotel Name?");
    const hotelLocation = prompt("Hotel Location?");
    if (!hotelName || !hotelLocation) return;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ Location: hotelLocation, Name: hotelName }),
    });
    if (!response.ok) throw new Error(response.statusText);
    location.reload();
  } catch (error) {
    alert(error.message);
  }
}
