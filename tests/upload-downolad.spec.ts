import ExcelJs from 'exceljs';
import { test, expect } from '@playwright/test';


async function writeExcelTest(searchValue: string, replaceValue: any, change: {rowChange: number, colChange: number}, filePath: string) {
// Create a new workbook 
// instance using ExcelJs
const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(filePath);
    console.log("Excel file loaded successfully");
    // Access the first worksheet in the workbook
    const worksheet = workbook.getWorksheet('Sheet1');
    // Read the Excel file to find the cell with the search value
    const output = await readExcel(worksheet, searchValue);

    if (worksheet) {
        // Modify the cell at the found position
        const cell = worksheet.getCell(output.row, output.column+change.colChange);
        cell.value = replaceValue;
        // Save the modified workbook to a new file
        await workbook.xlsx.writeFile(filePath.replace(".xlsx","_modified.xlsx"));
    }


}


async function readExcel(worksheet: ExcelJs.Worksheet | undefined, searchValue: string) {
    // define output object as default values
    let output = {row:-1, column:-1};
    // Iterate through each row and cell in the worksheet
    worksheet?.eachRow((row: ExcelJs.Row, rowNumber: number) => {
        // Log each cell's value to the console
        row.eachCell((cell: ExcelJs.Cell, colNumber: number) => {
            // Log each cell's value to the console
            if(cell.value === searchValue){
                output.row = rowNumber;
                output.column = colNumber;
            };
        });
    });
    return output;
}


//writeExcelTest("Mango",350,{rowChange:0,colChange:2},"C:\\Users\\cristian.vargasr\\Downloads\\downloadExcelTest.xlsx");

test('Upload and Download Excel Test', async ({ page }) => {
    const textSearch = "Mango";
    const replaceValue = "350";
    // Navigate to the webpage
    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
    //page.waitForEvent('domcontentloaded');
    const [download] = await Promise.all([
        page.waitForEvent('download'), // Waits for the download to start 
        // Initiates the download by clicking the download button
        // waitForEvent is used to handle the asynchronous nature of downloads 
        // by ensuring that the test waits for the download to complete before proceeding   
        page.getByRole('button', { name: 'Download' }).click(),
    ]); 
    const filePath = 'C:\\Users\\cristian.vargasr\\Downloads\\download.xlsx';
    // Save the downloaded file to a specific path
    await download.saveAs(filePath);

    // Initiate the download and wait for it to complete
    // const downloadPromise = page.waitForEvent('download');
    // await page.getByRole('button', { name: 'Download' }).click();
    // await downloadPromise;
    //page.waitForTimeout(6000); // Wait for 2 seconds to ensure download is complete
    
    //await page.pause();

    writeExcelTest(textSearch,replaceValue,{rowChange:0,colChange:2},"C:\\Users\\cristian.vargasr\\Downloads\\download.xlsx");
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles('C:\\Users\\cristian.vargasr\\Downloads\\download_modified.xlsx');
    //await page.pause();
    const textlocator = page.getByText(textSearch);
    const desiredRow = page.getByRole('row').filter({ has: textlocator });
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(replaceValue);


});    