import { selectBar, deselectBar, delay, updateBar, changeBar } from "./abstractSorter.js"

async function insertionSort(bars) {

    for (let i = 1; i < bars.length; i++) {
        let key = bars[i];

        let keyValue = key.style.height;

        let j = i - 1;

        /* Move elements of bars[0..i-1], that are
           greater than key, to one position ahead
           of their current position */
        while (j >= 0 && bars[j].style.height > keyValue) {

            await selectBar(bars[j + 1]);
            await selectBar(bars[j]);

            delay();

            await deselectBar(bars[j + 1]);
            await deselectBar(bars[j]);

            await changeBar(bars[j + 1], bars[j]);
            j = j - 1;
        }

        await updateBar(bars[j + 1], keyValue);
    }
}

export { insertionSort }