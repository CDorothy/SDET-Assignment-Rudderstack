exports.destinationPage=
class destinationPage {

    constructor(page){
        this.page = page;
        this.webhook = '//span[text()="New-Webhook-Destination"]';
        this.eventTab = '//div[text()="Events"]';
        this.deliveredNo = '//span[text()="Delivered"]/following-sibling::div/h2';
        this.failedNo = '//span[text()="Failed"]/following-sibling::div/h2'
    }

    async goToDestination(){
        await this.page.locator(this.webhook).click();
        await this.page.locator(this.eventTab).click();
    }

    async deliveredEvents(){
        const totalDelivered = await this.page.locator(this.deliveredNo).textContent();
        return totalDelivered;
    }

    async failedEvents(){
        const totalFailed = await this.page.locator(this.failedNo).textContent();
        return totalFailed;
    }
}