import { test, expect, request } from '@playwright/test'
import pet from '../../testData/pet.json'
import updatedata from '../../testData/updatepet.json'
test.describe('API Testing - CRUD pet', () => {

    test('Fetch a pet deatils', async ({request }) =>{
    const response = await request.get('https://petstore.swagger.io/v2/pet/548661')
        const resStatus = response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
        //expect(response.ok()).toBeTruthy()
        const headers = response.headers()
        console.log('Headers....', headers['content-type'])

        //application/json
        //expect(headers['content-type']).toEqual('application/json; charset=utf-8')
        expect(headers['content-type']).toEqual('application/json');
        const jsonData = await response.json()
        console.log('Json data list ...', jsonData)
        expect(jsonData.category.name).toBe('kangs name')
        expect(jsonData.tags[0].name).toBe('kangs tag 548661')

})

test('Create a new pet', async({ request }) => {
    const response = await request.post('https://petstore.swagger.io/v2/pet',
        {
            headers: {
                'Content-Type': 'application/json'
            },
            data: pet 
        })
        console.log(response.status())
        const jsonData = await response.json()
        console.log(await response.json())
        expect(response.status()).toBe(200)
        expect(jsonData.name).toBe('doggie')
        expect(jsonData.tags[1].name).toBe('Golden')
        expect(jsonData).toHaveProperty('name','doggie')
        expect(jsonData.name).toContain('doggie')
        expect(jsonData.status).toContain('available')

        })


        test('Update pet details', async({ request }) => {
        const response = await request.post('https://petstore.swagger.io/v2/pet',
        {
            headers: {
                'accept': 'application/json',
                'Content-Type': 'application/json'
            },
            data: updatedata 
        })
        console.log(response.status())
        await expect(response).toBeOK()
        const jsonData = await response.json()
        console.log(await response.json())
        expect(response.status()).toBe(200)
       // expect(jsonData.name).toBe('doggie')
       // expect(jsonData.tags[1].name).toBe('Golden')
       // expect(jsonData).toHaveProperty('name','doggie')
       // expect(jsonData.name).toContain('doggie')
       expect(jsonData.tags[0].name).toBe('kangs tag 548661')
            expect(jsonData).toHaveProperty('name', 'kitty')
       //expect(jsonData.status).toContain('available')
    })

    
})
