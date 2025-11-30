import  { selectBar , deselectBar , swap } from "./abstractSorter.js"

async function bubbleSort(bars) {



    for (let i = 0; i < bars.length - 1; i++) {

        let j = 0;

        for (; j < bars.length - i - 1; j++) {
           
            let bar1 = bars[j];
            let bar2 = bars[j + 1];

            await selectBar(bar1);
            await selectBar(bar2);

            if (bar1.style.height > bar2.style.height) {
                
                await swap(bar1, bar2);
            }
            await deselectBar(bar1);
            await deselectBar(bar2);
            
        }
        
    }

    
}


export {bubbleSort}