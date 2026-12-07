async function deleteHotel(url, hotelId) {
  try {
    const response = await fetch(url, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: hotelId }),
    });
    if (!response.ok) throw new Error(response.statusText);
    location.reload();
  } catch (error) {
    alert(error.message);
  }
}
