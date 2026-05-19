import {test, expect} from '@playwright/test'
import LoginPage from '../pages/LoginPage'
import ProductListPage from '../pages/ProductListPage'
import {items} from '../testData/items.json'
import CartPage from '../pages/CartPage'
import CheckOutPage from '../pages/CheckOutPage'


test.describe('Placeorder Test....', () => {

    let loginPage: LoginPage
    let listPage: ProductListPage
    let cartPage: CartPage
    let checkOutPage: CheckOutPage

     test.beforeEach(async ({ page }) => {
        await page.goto('/')
        loginPage = new LoginPage(page)
        listPage = new ProductListPage(page)
        cartPage= new CartPage(page)
        checkOutPage = new CheckOutPage(page)
        await loginPage.loginIntoApp('standard_user', 'secret_sauce')
        expect(await listPage.isUserValid()).toBeVisible()
    })
    // test('Place order', async({ page }) => {
    //     const listPage = new productListPage(page)
    //     await listPage.addItemsToCart()
    //     await listPage.viewCartPage()

    test('Checkout items',async({page}) =>{
        await listPage.addItemToCart(items[0].name)
        await listPage.addItemToCart(items[1].name)
        await listPage.viewCartPage() 
        const itemCount = await(await cartPage.isItemsAdded()).count()
        expect(itemCount).toBeGreaterThan(0)
        if(itemCount>0){
            await cartPage.checkOut()
            await checkOutPage.checkOutitems('Ajay','Test','2345')
            await checkOutPage.finishorder()
            //expect(await checkOutPage.i)
        }
    })
    })