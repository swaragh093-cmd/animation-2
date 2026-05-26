document.addEventListener('DOMContentLoaded', () => {
  const runwayLane = document.querySelector('.runway-lane');
  const runwayLooks = document.querySelectorAll('.runway-look');
  const lookNumberDisplay = document.getElementById('look-number');

  if (!runwayLane || runwayLooks.length === 0) return;

  // Add event listeners to each look for hover focus switching
  runwayLooks.forEach((look) => {
    look.addEventListener('mouseenter', () => {
      // 1. Remove active focus class from all looks
      runwayLooks.forEach((l) => l.classList.remove('active-focus'));

      // 2. Set active focus on current hovered look
      look.classList.add('active-focus');

      // 3. Mark the runway lane as having an active hover
      runwayLane.classList.add('has-hovered-look');

      // 4. Update the look number in the left panel
      const lookVal = look.getAttribute('data-look');
      if (lookNumberDisplay && lookVal) {
        lookNumberDisplay.textContent = lookVal;
      }
    });
  });

  // Reset back to default look (Look 01) when mouse leaves the runway lane
  runwayLane.addEventListener('mouseleave', () => {
    // 1. Reset look active focus to Look 1
    runwayLooks.forEach((l) => {
      if (l.classList.contains('look-1')) {
        l.classList.add('active-focus');
      } else {
        l.classList.remove('active-focus');
      }
    });

    // 2. Remove the hover container styling
    runwayLane.classList.remove('has-hovered-look');

    // 3. Reset the look number display to 01
    if (lookNumberDisplay) {
      lookNumberDisplay.textContent = '01';
    }
  });
});
