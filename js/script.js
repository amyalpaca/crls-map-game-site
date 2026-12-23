const mapRegions = document.querySelectorAll('.map-region');
const mapInfoText = document.getElementById('map-info-text');

if (mapInfoText) {
    mapRegions.forEach((region) => {
        region.addEventListener('click', () => {
            mapInfoText.textContent = region.dataset.name;
        });
    });
}
