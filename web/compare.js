let jsonA = null;
let jsonB = null;

const setupFileUpload = (containerId, fileId, onComplete) => {
    const container = document.getElementById(containerId);
    const fileInput = document.getElementById(fileId);

    container.addEventListener('click', () => fileInput.click());
    
    container.addEventListener('dragover', (e) => {
        e.preventDefault();
        container.classList.add('dragover');
    });
    
    container.addEventListener('dragleave', () => container.classList.remove('dragover'));
    
    container.addEventListener('drop', (e) => {
        e.preventDefault();
        container.classList.remove('dragover');
        handleFile(e.dataTransfer.files[0], onComplete);
    });
    
    fileInput.addEventListener('change', (e) => handleFile(e.target.files[0], onComplete));
};

const handleFile = (file, callback) => {
    if (!file || file.type !== "application/json") return;
    const reader = new FileReader();
    reader.onload = (e) => callback(JSON.parse(e.target.result));
    reader.readAsText(file);
};

const runComparison = () => {
    document.getElementById('loading-zone').classList.add('hidden');
    document.getElementById('results-zone').classList.remove('hidden');
    document.getElementById('comparison-time').textContent = new Date().toLocaleString();
    renderComparison();
};

const renderComparison = () => {
    const resultsZone = document.getElementById('results-zone');
    resultsZone.innerHTML = '';

    const labelCol = document.createElement('div'); 
    labelCol.className = 'spec-label-col';
    const pcACol = document.createElement('div'); 
    pcACol.className = 'pc-data-col';
    const pcBCol = document.createElement('div'); 
    pcBCol.className = 'pc-data-col';

    pcACol.innerHTML = `<div class="compare-card"><h3>PC A</h3></div>`;
    pcBCol.innerHTML = `<div class="compare-card"><h3>PC B</h3></div>`;

    pcACol.appendChild(createHardwareSection(jsonA, jsonB, "A"));
    pcBCol.appendChild(createHardwareSection(jsonA, jsonB, "B"));

    pcACol.appendChild(createSystemSection(jsonA, "A"));
    pcBCol.appendChild(createSystemSection(jsonB, "B"));

    pcACol.appendChild(createStorageSection(jsonA, "A"));
    pcBCol.appendChild(createStorageSection(jsonB, "B"));

    pcACol.appendChild(createSoftwareSection(jsonA, "A"));
    pcBCol.appendChild(createSoftwareSection(jsonB, "B"));

    resultsZone.appendChild(labelCol);
    resultsZone.appendChild(pcACol);
    resultsZone.appendChild(pcBCol);
};

const createHardwareSection = (dataA, dataB, pcId) => {
    const dataCurrent = pcId === "A" ? dataA : dataB;
    const dataOther = pcId === "A" ? dataB : dataA;
    const container = document.createElement('div');
    container.className = 'spec-category-container';
    
    container.innerHTML = `<div class="spec-category-label">🚀 ÉLITE (CPU/RAM)</div>`;

    const isCpuWinner = dataCurrent.hardware.cpu.NumberOfCores > dataOther.hardware.cpu.NumberOfCores;
    const cpuWinClass = isCpuWinner ? 'highlight-win' : '';
    
    container.innerHTML += `
        <div class="compare-card">
            <h4>CPU: ${dataCurrent.hardware.cpu.Name}</h4>
            <p class="${cpuWinClass}">Cœurs : ${dataCurrent.hardware.cpu.NumberOfCores || "N/A"}</p>
            <p>Vitesse Max : ${dataCurrent.hardware.cpu.MaxClockSpeed || "Unknown"} GHz</p>
        </div>
    `;

    const isRamWinner = dataCurrent.hardware.ram.RAM_Total_GB > dataOther.hardware.ram.RAM_Total_GB;
    const ramWinClass = isRamWinner ? 'highlight-win' : '';

    container.innerHTML += `
        <div class="compare-card">
            <h4>TOTAL RAM</h4>
            <p class="${ramWinClass}">${dataCurrent.hardware.ram.RAM_Total_GB || 0} GB</p>
        </div>
    `;

    return container;
};

const createSystemSection = (data, pcId) => {
    const container = document.createElement('div');
    container.className = 'spec-category-container';
    container.innerHTML = `<div class="spec-category-label">💻 SYSTÈME</div>`;
    
    container.innerHTML += `
        <div class="compare-card">
            <h4>OS</h4>
            <p>${data.system.os.System} ${data.system.os.Release}</p>
            <p>Architecture: ${data.system.os.Architecture}</p>
        </div>
    `;
    return container;
};

const createStorageSection = (data, pcId) => {
    const container = document.createElement('div');
    container.className = 'spec-category-container';
    container.innerHTML = `<div class="spec-category-label">💾 STOCKAGE</div>`;
    
    let disksHtml = '';
    data.system.disks.forEach(disk => {
        const barClass = disk.Percent_Used > 80 ? 'disk-usage-bar-ambre' : 'disk-usage-bar-cyan';
        disksHtml += `
            <div class="compare-card">
                <h4>${disk.Mountpoint} (${disk.Fstype})</h4>
                <p>${disk.Free_GB} GB libres / ${disk.Total_GB} GB</p>
                <div class="disk-usage-bar-container">
                    <div class="disk-usage-bar ${barClass}" style="width: ${disk.Percent_Used}%"></div>
                </div>
            </div>
        `;
    });
    
    if (!disksHtml) disksHtml = `<div class="compare-card"><p>Aucun disque lisible</p></div>`;
    container.innerHTML += disksHtml;
    
    return container;
};

const createSoftwareSection = (data, pcId) => {
    const container = document.createElement('div');
    container.className = 'spec-category-container';
    const totalSoft = data.software ? data.software.length : 0;
    container.innerHTML = `<div class="spec-category-label">📦 LOGICIELS (${totalSoft})</div>`;
    
    if (totalSoft === 0) {
        container.innerHTML += `<div class="compare-card"><p>Aucun logiciel détecté</p></div>`;
        return container;
    }

    const maxDisplay = 15;
    const softwareList = data.software.slice(0, maxDisplay).map(s => 
        `<li>${s.Name} <span style="font-size:0.8em;color:var(--text-sub)">${s.Version || ''}</span></li>`
    ).join('');
    
    const moreCount = totalSoft > maxDisplay ? totalSoft - maxDisplay : 0;
    const moreHtml = moreCount > 0 ? `<p style="margin-top:10px;color:var(--accent-secondary);font-weight:bold;">+ ${moreCount} autres...</p>` : '';

    container.innerHTML += `
        <div class="compare-card">
            <ul style="list-style:none;padding:0;margin:0;font-size:0.85rem;line-height:1.5;">
                ${softwareList}
            </ul>
            ${moreHtml}
        </div>
    `;
    return container;
};

document.addEventListener('DOMContentLoaded', () => {
    setupFileUpload('upload-a', 'file-a', (data) => {
        jsonA = data;
        if (jsonB) runComparison();
    });
    
    setupFileUpload('upload-b', 'file-b', (data) => {
        jsonB = data;
        if (jsonA) runComparison();
    });
});
