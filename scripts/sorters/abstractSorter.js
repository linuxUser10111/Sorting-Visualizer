
const selectedBarClassName = "selected";
const swappedBarClassName = "changed";
const sortedBarClassName = "sorted";

const notification = document.getElementById("alert");
const notificationMessage = document.getElementById("alertContent");

const delayId = "delay-time";


let delayMS = 100;

function changeDelayPeriod() {
    delayMS = document.getElementById(delayId).value;

}
async function setAsSorted(bar) {
    await delay();
    bar.classList.add(sortedBarClassName);

}

async function selectBar(bar) {
    await delay();
    bar.classList.add(selectedBarClassName);
}

async function deselectBar(bar) {
    await delay();
    bar.classList.remove(selectedBarClassName);
}

async function swap(bar1, bar2) {
    bar1.classList.add(swappedBarClassName);
    bar2.classList.add(swappedBarClassName);
    await delay(delayMS);

    const bar1Height = bar1.style.height;
    bar1.style.height = bar2.style.height;
    bar2.style.height = bar1Height;
    await delay(delayMS);

    bar1.classList.remove(swappedBarClassName);
    bar2.classList.remove(swappedBarClassName);
}

async function changeBar(bar1, bar2) {
    bar1.classList.add(swappedBarClassName);
    bar2.classList.add(swappedBarClassName);
    await delay(delayMS);

    bar1.style.height = bar2.style.height;

    bar1.classList.remove(swappedBarClassName);
    bar2.classList.remove(swappedBarClassName);

}

async function updateBar(bar1, value) {
    bar1.classList.add(swappedBarClassName);
    await delay(delayMS);

    bar1.style.height = value;

    bar1.classList.remove(swappedBarClassName);

}

function delay() {
    return new Promise(resolve => {
        setTimeout(resolve, delayMS);
    });
}


function displayNotification(message) {
    notificationMessage.innerHTML = "";
    notificationMessage.innerHTML = message;
    notification.style.display = "block";
}

export { setAsSorted, selectBar, deselectBar, swap, delay, displayNotification, changeDelayPeriod, updateBar, changeBar }