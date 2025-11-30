import  { selectBar , deselectBar , swap , delay} from "./abstractSorter.js"


async function selectionSort(bars) {

    for (let i = 0; i < bars.length - 1; i++) {

        let minIndex = i;

        for (let j = i + 1; j < bars.length; j++) {
            
            let bar1 = bars[minIndex];
            let bar2 = bars[j];

            await selectBar(bar1);
            await selectBar(bar2);

            if (bar2.style.height < bar1.style.height) {
                minIndex = j;
                
                delay();
                await deselectBar(bar1);
            } else {
                delay();
                await deselectBar(bar2);
            }

        }

        let bar1 = bars[i];
        let bar2 = bars[minIndex];
        
        await deselectBar(bar1);
        await deselectBar(bar2);
        
        await swap(bar1, bar2);
        
    }
    
}

export {selectionSort}