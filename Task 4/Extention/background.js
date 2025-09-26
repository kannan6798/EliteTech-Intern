let activeTab = null;
let activeStartTime = null;

chrome.tabs.onActivated.addListener(async ({ tabId }) => {
    const tab = await chrome.tabs.get(tabId);
    handleTabChange(tab.url);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (tab.active && changeInfo.status === "complete") {
        handleTabChange(tab.url);
    }
});

function handleTabChange(url) {
    const now = Date.now();

    if (activeTab && activeStartTime) {
        const timeSpent = Math.floor((now - activeStartTime) / 1000); // in seconds
        saveTime(activeTab, timeSpent);
    }

    activeTab = new URL(url).hostname;
    activeStartTime = now;
}

function saveTime(domain, time) {
    chrome.storage.local.get(["activity"], (result) => {
        const activity = result.activity || {};
        if (!activity[domain]) activity[domain] = 0;
        activity[domain] += time;
        chrome.storage.local.set({ activity });
    });
}
