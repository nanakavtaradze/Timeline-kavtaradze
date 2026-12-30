fetch("timeline.json")
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    const options = {
      height: 620,
      timenav_position: "bottom",
      initial_zoom: 2,
      start_at_slide: 0
    };
    window.timeline = new TL.Timeline("timeline-embed", data, options);
  })
  .catch(error => {
    console.error("JSON loading error:", error);
  });