const PRODUCTIVE_SITES = ['github.com', 'stackoverflow.com', 'vscode.dev', 'w3schools.com'];

chrome.storage.local.get("activity", (result) => {
  const activity = result.activity || {};
  let html = "<table><tr><th>Website</th><th>Time (mins)</th><th>Type</th></tr>";

  Object.entries(activity).forEach(([site, seconds]) => {
    const minutes = Math.floor(seconds / 60);
    const type = PRODUCTIVE_SITES.includes(site) ? 'Productive' : 'Unproductive';
    html += `<tr><td>${site}</td><td>${minutes}</td><td>${type}</td></tr>`;
  });

  html += "</table>";
  document.getElementById('data').innerHTML = html;
});
