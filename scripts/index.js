import { quickS } from "./sorters/quickSort.js"
import { insertionSort } from "./sorters/insertionSort.js"
import { selectionSort } from "./sorters/selectionSort.js"
import { bubbleSort } from "./sorters/bubbleSort.js"
import { sortMerge } from "./sorters/mergeSort.js"
import { changeDelayPeriod, displayNotification, setAsSorted } from "./sorters/abstractSorter.js"

const barsContainer = document.getElementById("bars-container");
const generateArrayButton = document.getElementById("generateArrayButton");
const sortButton = document.getElementById("sortButton");

const sortingTypeSelect = document.getElementById("sorting-type");


const barClassName = "bar";


let isSorted = false;

function generateArray() {
    // remove all existing bars
    barsContainer.innerHTML = "";

    for (let index = 0; index < 100; index++) {
        const barHeight = (Math.random() * 80) + 10;
        const bar = document.createElement('div');
        bar.classList.add(barClassName);
        bar.style.height = `${barHeight}` + "%";
        barsContainer.appendChild(bar);
    }

    isSorted = false;
}

function changeGlobalDelayPeriod() {
    changeDelayPeriod();
}



async function sort() {

    generateArrayButton.disabled = true;
    sortButton.disabled = true;
    sortingTypeSelect.disabled = true;


    if (!isSorted) {
        let status = await startSorting();

        if (status) {
            isSorted = true;
        }
    } else {
        displayNotification("Array is already sorted!");
    }

    generateArrayButton.disabled = false;
    sortButton.disabled = false;
    sortingTypeSelect.disabled = false;

}

async function startSorting() {
    let bars = document.getElementsByClassName(barClassName);

    let selectedSorting = sortingTypeSelect.options[sortingTypeSelect.selectedIndex].value;

    switch (selectedSorting) {
        case "Selectionsort":
            await selectionSort(bars);
            break;

        case "Bubblesort":
            await bubbleSort(bars);
            break;

        case "Mergesort":
            await sortMerge(bars);
            break;

        case "Quicksort":
            await quickS(bars);
            break;

        case "Insertionsort":
            await insertionSort(bars);
            break;
 

        default:
            displayNotification("Sorting type was not selected!");
            return false;
    }

    await checkSortStatus(bars);

    return true;


}

async function checkSortStatus(bars) {

    for (let index = 0; index < bars.length; index++) {

        await setAsSorted(bars[index]);

    }

}


export { sort, changeGlobalDelayPeriod, generateArray }