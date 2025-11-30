import { selectBar, deselectBar, swap, delay } from "./abstractSorter.js"


// Main function that sorts arr[l..r] using
// merge()
async function mergeSort(bars, l, r) {

    if (l < r) {

        // Find the middle point
        let m = Math.floor(l + (r - l) / 2);

        // Sort first and second halves
        await mergeSort(bars, l, m);
        await mergeSort(bars, m + 1, r);

        // Merge the sorted halves
        await merge(bars, l, m, r);
    }

}

// Merges two subarrays of arr[].
// First subarray is arr[l..m]
// Second subarray is arr[m+1..r]
async function merge(bars, start, m, end) {


    let start2 = m + 1;

    await selectBar(bars[m]);
    await selectBar(bars[start2]);

    delay();
    
    await deselectBar(bars[start2]);
    await deselectBar(bars[m]);

    // If the direct merge is already sorted
    if (bars[m].style.height <= bars[start2].style.height) {
        return;
    }

    // Two pointers to maintain start
    // of both arrays to merge
    while (start <= m && start2 <= end) {

        // If element 1 is in right place
        await selectBar(bars[start]);
        await selectBar(bars[start2]);

        if (bars[start].style.height <= bars[start2].style.height) {

            await deselectBar(bars[start]);

            start++;
        }
        else {
            let index = start2;

            await deselectBar(bars[start]);
            await deselectBar(bars[start2]);

            // Shift all the elements between element 1
            // element 2, right by 1.
            while (index != start) {
                await swap(bars[index], bars[index -1]);
                index--;
            }

            // Update all the pointers
            start++;
            m++;
            start2++;
        }
    }
}

async function sortMerge(bars) {
    await mergeSort(bars, 0, bars.length - 1)
}


export { sortMerge }