import  { selectBar , deselectBar , swap, delay } from "./abstractSorter.js"

// partition function
async function partition(bars, low, high) {
        
    // choose the pivot
    let pivot = bars[high];

    await selectBar(pivot);
    
    // index of smaller element and indicates 
    // the right position of pivot found so far
    let i = low - 1;

    // traverse arr[low..high] and move all smaller
    // elements to the left side. Elements from low to 
    // i are smaller after every iteration
    for (let j = low; j <= high - 1; j++) {

        await selectBar(bars[i + 1]);
        await selectBar(bars[j]);

        await delay();

        await deselectBar(bars[i + 1]);
        await deselectBar(bars[j]);

        if (bars[j].style.height < pivot.style.height) {
            i++;
            await swap(bars[i], bars[j]);

        }
    }
    
    
    await deselectBar(pivot);
    // Move pivot after smaller elements and
    // return its position
    await swap(bars[i + 1], bars[high]);  
    return i + 1;
}


// the QuickSort function implementation
async function quickSort(bars, low, high) {
    if (low < high) {
        
        // pi is the partition return index of pivot
        let pi = await partition(bars, low, high);

        // recursion calls for smaller elements
        // and greater or equals elements
        await quickSort(bars, low, pi - 1);
        await quickSort(bars, pi + 1, high);
    }
}

async function quickS(bars) {
    
    await quickSort(bars, 0, bars.length -1);
}

export {quickS}