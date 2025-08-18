exports.connectionPage=
class connectionPage {

    constructor(page){
        this.page = page;
        this.dataPlaneUrl = '.sc-jrkPvW.ebfakN.text-ellipsis';
        this.writeKey = '//span[text()="31PeFKGxLGOI0FpoijtISwyNeWJ"]/following-sibling::button';
    }

    async getdataPlaneUrl() {
        return await this.page.locator(this.dataPlaneUrl).textContent();
    }

    async getwriteKey() {
        const context = this.page.context();
        await context.grantPermissions(['clipboard-read', 'clipboard-write']);

        await this.page.locator(this.writeKey).click();

        const writeKeyValue = await this.page.evaluate(async () => {
        return await navigator.clipboard.readText();
        });
        
        return writeKeyValue;

    }
}