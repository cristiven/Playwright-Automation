import { test, expect } from '@playwright/test';    

test('Calendar validations', async ({ page }) => {
    const monthNumber = "6"; // July (0-indexed)
    const yearNumber = "2024";
    const dateNumber = "15";
    const expectedDate = [monthNumber, dateNumber, yearNumber];

    await page.goto('v');
    await page.locator('.react-date-picker__inputGroup').click();
    await page.locator('.react-calendar__navigation__label').click(); // Navigate to next month
    await page.locator('.react-calendar__navigation__label').click(); // Navigate to next month again
    await page.getByText(yearNumber).click(); // Select year
    await page.locator('.react-calendar__year-view__months__month').nth(parseInt(monthNumber)-1).click(); // Confirm month selection    
    await page.locator("//abbr[text()='" + dateNumber + "']").click(); // Select date
    // Add assertions or further actions as needed
    const inputValue = page.locator('.react-date-picker__inputGroup__input')
    for( let i=0; i<expectedDate.length; i++) {
        const value = await inputValue.nth(i).inputValue();
        expect(value).toBe(expectedDate[i]);
    }
    

  
});