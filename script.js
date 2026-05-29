document.addEventListener('DOMContentLoaded', () => {

    const mapPlots = document.querySelectorAll('.map-plot');
    const plotIdElement = document.getElementById('plotId');
    const plotStatusElement = document.getElementById('plotStatus');
    const plotSectorElement = document.getElementById('plotSector');
    const plotSizeElement = document.getElementById('plotSize');
    const plotTreesElement = document.getElementById('plotTrees');
    const plotPriceElement = document.getElementById('plotPrice');
    const checkoutFormWrapper = document.getElementById('checkoutFormWrapper');
    const matchCounter = document.getElementById('matchCounter');
    const previewFrame = document.querySelector('.landscape-preview-frame');

    const sectorGradients = {
        "Forest Ridge": "linear-gradient(135deg, #2C5E43 0%, #A2C4B3 100%)",
        "High Meadow": "linear-gradient(135deg, #C5A46E 0%, #EDE4D3 100%)",
        "Streamside": "linear-gradient(135deg, #2B4C5E 0%, #B4CADA 100%)"
    };

    // 1. Plot Selection Manager
    mapPlots.forEach(plot => {
        plot.addEventListener('click', () => {
            if (plot.classList.contains('filtered-out')) return;

            const id = plot.getAttribute('data-id');
            const sector = plot.getAttribute('data-sector');
            const size = plot.getAttribute('data-size');
            const trees = plot.getAttribute('data-trees');
            const rawPrice = parseInt(plot.getAttribute('data-price'));
            const status = plot.getAttribute('data-status');

            const currentActive = document.querySelector('.map-plot.active');
            if (currentActive) currentActive.classList.remove('active');
            plot.classList.add('active');

            plotIdElement.textContent = id;
            plotSectorElement.textContent = sector;
            plotSizeElement.textContent = size;
            plotTreesElement.textContent = `${trees} Active Ecosystem Units`;

            if (sectorGradients[sector]) {
                previewFrame.style.background = sectorGradients[sector];
            }

            if (status === 'Available') {
                plotPriceElement.textContent = `$${rawPrice.toLocaleString()}`;
                plotStatusElement.textContent = 'Available';
                plotStatusElement.className = 'status-badge available-badge';
                plotPriceElement.style.color = 'var(--accent-sage)';
                checkoutFormWrapper.style.display = 'block';
            } else {
                plotPriceElement.textContent = 'Reserved';
                plotStatusElement.textContent = 'Allocated';
                plotStatusElement.className = 'status-badge reserved-badge';
                plotPriceElement.style.color = 'var(--gold-reserved)';
                checkoutFormWrapper.style.display = 'none';
            }
        });
    });

    // 2. Filter Toggling Mechanics
    const filterChips = document.querySelectorAll('.chip');
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelector('.chip.active').classList.remove('active');
            chip.classList.add('active');

            const selectedFilter = chip.getAttribute('data-filter');
            let matchedAvailableCount = 0;

            mapPlots.forEach(plot => {
                const sector = plot.getAttribute('data-sector');
                const status = plot.getAttribute('data-status');

                if (selectedFilter === 'all' || sector === selectedFilter) {
                    plot.classList.remove('filtered-out');
                    if (status === 'Available') matchedAvailableCount++;
                } else {
                    plot.classList.add('filtered-out');
                    plot.classList.remove('active');
                }
            });
            matchCounter.textContent = `${matchedAvailableCount} Plots Available`;
        });
    });

    // 3. Glitch-Free Live Ledger Feed Engine
    const trackerText = document.getElementById('liveTrackerText');
    const simulationEvents = [
        "Plot 104 coordinate token secured by premium investor.",
        "Paulownia Tomentosa carbon sequestration index synchronized for Sector A.",
        "Centralized city-type fiber optic mesh initialized for Plot 201.",
        "Plot 102 successfully updated to Verified Status in Noste ledger.",
        "Geological foundation radar survey completed for High Meadow plots.",
        "Plot 205 allocation packet generated for client routing.",
        "Solar grid micro-station parameters synchronized for Sector C.",
        "Physical boundary coordinates verified near Trialeti forest line."
    ];

    let currentLogIndex = 0;
    const cycleTrackerFeed = () => {
        if (!trackerText) return;
        trackerText.classList.add('fade-out');
        setTimeout(() => {
            trackerText.textContent = simulationEvents[currentLogIndex];
            trackerText.classList.remove('fade-out');
            currentLogIndex = (currentLogIndex + 1) % simulationEvents.length;
        }, 400);
    };

    setInterval(cycleTrackerFeed, 5000);
    cycleTrackerFeed();
});